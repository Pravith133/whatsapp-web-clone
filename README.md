WhatsApp Web Clone (combined)
=============================
This archive contains two folders:
- backend: Node.js + Express backend with payload processor and APIs
- frontend: React frontend (minimal) that connects to the backend

Quick start:
1. Backend:
   cd backend
   npm install
   copy .env.example to .env and set MONGO_URI
   put JSON payloads into payloads/ folder
   npm run process-payloads
   npm start

2. Frontend:
   cd frontend
   npm install
   copy .env.example to .env and set REACT_APP_API_URL
   npm start

