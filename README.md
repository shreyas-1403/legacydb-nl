# Natural Language Interface for Legacy DB Modernisation

A full-stack AI system that translates plain English questions into 
precise SQL queries and executes them against a PostgreSQL database.

## Tech Stack
- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **AI**: Groq API (LLaMA 3.3 70B)
- **Database**: PostgreSQL
- **Prompt Engineering**: Schema injection + few-shot examples

## Features
- Natural language to SQL translation
- Live schema explorer sidebar
- SQL safety validator (SELECT only)
- Confidence scoring (High / Medium / Low)
- Plain-English query explanation
- Query history panel

## How to Run

### Backend
```bash
cd backend
npm install
node server.js
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Database
```bash
psql -U postgres -d legacycorp -f schema.sql
psql -U postgres -d legacycorp -f seed.sql
```

## Environment Variables
Create `backend/.env`:
GROQ_API_KEY=your_groq_api_key_here
DB_USER=postgres
DB_HOST=localhost
DB_NAME=legacycorp
DB_PASSWORD=1234
DB_PORT=5432
PORT=3001

Built at ComputeX 2026 Hackathon — Top 9 out of 72 teams.