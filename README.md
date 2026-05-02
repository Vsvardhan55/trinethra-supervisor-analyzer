# Trinethra Supervisor Feedback Analyzer

## Stack
- React
- Node.js
- Express
- Ollama (llama3.2)

## Features
- Transcript input
- AI score suggestion
- Evidence extraction
- KPI mapping
- Gap analysis
- Follow-up questions

## Run Steps

### Backend
cd backend
npm install
node server.js

### Frontend
cd frontend
npm install
npm run dev

### AI
ollama run llama3.2

## Architecture
Frontend sends transcript to Express backend. Backend prompts Ollama and returns structured JSON.

## Future Improvements
- Editable analyst review workflow
- Transcript highlighting
- Export PDF report

## Notes
Built for DeepThought internship assignment.