const express = require('express');
const router = express.Router();
const { pool } = require('../db');
const { SYSTEM_PROMPT, buildUserMessage } = require('../prompt');
const { buildSchemaContext } = require('../config/schema');
require('dotenv').config();

function validateSQL(sql) {
  const forbidden = [
    'INSERT', 'UPDATE', 'DELETE', 'DROP',
    'ALTER', 'TRUNCATE', 'EXEC'
  ];
  const upper = sql.toUpperCase().trim();

  // Use word boundary check — avoids blocking "created_at", "alter_id" etc.
  for (const keyword of forbidden) {
    const regex = new RegExp(`\\b${keyword}\\b`);
    if (regex.test(upper)) {
      throw new Error(`Blocked: contains forbidden keyword "${keyword}"`);
    }
  }

  // Block SQL comments separately
  if (upper.includes('--') || upper.includes('/*')) {
    throw new Error('Blocked: SQL comments are not permitted');
  }

  if (!upper.trim().startsWith('SELECT') && !upper.trim().startsWith('WITH')) {
    throw new Error('Only SELECT queries are permitted');
  }

  return true;
}

router.post('/', async (req, res) => {
  const { question } = req.body;

  if (!question || question.trim() === '') {
    return res.status(400).json({ error: 'Question is required' });
  }

  try {
    const schemaContext = await buildSchemaContext();
    const maxAttempts = 3;
    let errorContext = null;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      let currentQuestion = question;
      if (errorContext) {
        currentQuestion += `\n\nYour previous SQL query:\n${errorContext.sql}\n\nFailed with this database error:\n${errorContext.message}\n\nPlease analyze the mistake and provide a corrected SQL query. Remember to output ONLY valid JSON.`;
      }

      const userMessage = buildUserMessage(schemaContext, currentQuestion);

      try {
        console.log(`[Attempt ${attempt}] Sending query to LLM...`);
        // Call Groq API
        const groqResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.GROQ_API_KEY}`
          },
          body: JSON.stringify({
            model: 'llama-3.3-70b-versatile',
            temperature: 0.1,
            max_tokens: 1000,
            messages: [
              { role: 'system', content: SYSTEM_PROMPT },
              { role: 'user', content: userMessage }
            ]
          })
        });

        const groqData = await groqResponse.json();
        
        if (!groqData.choices || !groqData.choices[0]) {
          throw new Error('Invalid response from AI model');
        }

        const rawText = groqData.choices[0].message.content;
        const cleaned = rawText.replace(/```json|```/g, '').trim();
        const parsed = JSON.parse(cleaned);

        const { sql, explanation, assumptions, confidence } = parsed;

        validateSQL(sql);

        const dbResult = await pool.query(sql);

        // If execution finishes successfully, return and break out
        console.log(`[Attempt ${attempt}] Success!`);
        return res.json({
          sql,
          explanation,
          assumptions,
          confidence,
          results: dbResult.rows,
          columns: dbResult.fields.map(f => f.name)
        });

      } catch (err) {
        console.error(`[Attempt ${attempt}] failed:`, err.message);
        
        // Save the error context so the next attempt can reflect on it
        // Note: err might not have .sql on it natively, but if it parsed, the last run's SQL is available
        // Unfortunately, if JSON parsing fails, we won't have 'sql', but we can still pass the error.
        errorContext = {
           message: err.message,
           sql: typeof parsed !== 'undefined' && parsed ? parsed.sql : 'Unknown/Invalid prior generation'
        };

        if (attempt === maxAttempts) {
          throw new Error(`Failed after ${maxAttempts} attempts. Last error: ${err.message}`);
        }
      }
    }
  } catch (err) {
    console.error('Final query error:', err.message);
    return res.status(500).json({
      error: err.message || 'Failed to process query'
    });
  }
});

router.get('/schema', async (req, res) => {
  try {
    const schema = await buildSchemaContext();
    res.json({ schema });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load schema' });
  }
});

module.exports = router;