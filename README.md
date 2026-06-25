# WanderlustAI

This workspace is split into two separate projects:

- `frontend`: React frontend built with Vite
- `backend`: Express backend API

## Setup

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:5173` by default.

### Backend

```powershell
cd backend
npm install
npm start
```

The backend listens on `http://localhost:4000` and exposes:

- `POST /api/itinerary`

## Usage

1. Start the backend (`backend/npm start`).
2. Start the frontend (`frontend/npm run dev`).
3. Open the frontend in the browser and submit the travel form.

## File structure

- `frontend/package.json` - frontend dependencies and scripts
- `frontend/vite.config.js` - Vite configuration
- `frontend/src/main.jsx` - entry point for React
- `frontend/src/WanderlustAI.jsx` - main component
- `frontend/src/index.css` - base styles
- `backend/package.json` - backend dependencies and scripts
- `backend/index.js` - Express API server
