require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT),
});

async function buildSchemaContext() {
  try {
    const columnsResult = await pool.query(`
      SELECT table_name, column_name, data_type
      FROM information_schema.columns
      WHERE table_schema = 'public'
      ORDER BY table_name, ordinal_position
    `);

    const fkResult = await pool.query(`
      SELECT
        tc.table_name,
        kcu.column_name,
        ccu.table_name AS foreign_table,
        ccu.column_name AS foreign_column
      FROM information_schema.table_constraints tc
      JOIN information_schema.key_column_usage kcu
        ON tc.constraint_name = kcu.constraint_name
      JOIN information_schema.constraint_column_usage ccu
        ON ccu.constraint_name = tc.constraint_name
      WHERE tc.constraint_type = 'FOREIGN KEY'
    `);

    const tables = {};
    columnsResult.rows.forEach(row => {
      if (!tables[row.table_name]) tables[row.table_name] = [];
      tables[row.table_name].push(`${row.column_name} (${row.data_type})`);
    });

    let schema = `DATABASE SCHEMA FOR LEGACYCORP:\n\n`;
    for (const [tableName, columns] of Object.entries(tables)) {
      schema += `Table: ${tableName}\n`;
      schema += `  Columns: ${columns.join(', ')}\n`;
      try {
        const samples = await pool.query(`SELECT * FROM ${tableName} LIMIT 2`);
        schema += `  Sample data: ${JSON.stringify(samples.rows)}\n`;
      } catch (e) {}
      schema += '\n';
    }

    schema += `RELATIONSHIPS:\n`;
    fkResult.rows.forEach(fk => {
      schema += `  ${fk.table_name}.${fk.column_name} → ${fk.foreign_table}.${fk.foreign_column}\n`;
    });

    return schema;

  } catch (err) {
    console.error('Schema build error:', err.message);
    return 'Schema unavailable';
  }
}

module.exports = { buildSchemaContext };