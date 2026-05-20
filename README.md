# Smart Leads Dashboard

A full-stack Lead Management Dashboard built with the MERN stack and TypeScript.

## Live Demo
- Frontend: https://smart-leads-dashboard.vercel.app
- Backend: https://smart-leads-backend-s5zq.onrender.com

## Tech Stack
- Frontend: React.js, TypeScript, TailwindCSS
- Backend: Node.js, Express.js, TypeScript
- Database: MongoDB + Mongoose
- Auth: JWT + bcrypt

## Features
- JWT Authentication with Role-Based Access Control (Admin/Sales)
- Full Leads CRUD (Create, Read, Update, Delete)
- Advanced filtering by Status, Source, Search
- Debounced Search
- Backend Pagination (10 records per page)
- CSV Export
- Responsive UI with loading/empty/error states
- Docker support

## Setup Instructions

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- Docker (optional)

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Fill in your .env values
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

### Docker Setup
```bash
docker-compose up --build
```

## Environment Variables
See `backend/.env.example` for required variables.

## API Endpoints
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me
- GET /api/leads
- POST /api/leads
- GET /api/leads/:id
- PUT /api/leads/:id
- DELETE /api/leads/:id
- GET /api/leads/export/csv