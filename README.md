# EcoTrack AI – Carbon Footprint Tracker 🌿

EcoTrack AI is a full-stack sustainability web platform that allows users to track their daily activities (transportation, electricity, and food) to calculate their carbon footprint. Integrated with **Google Gemini GenAI**, it provides personalized, actionable eco-friendly suggestions to help users reduce their emissions and live more sustainably.

![EcoTrack AI Preview](https://via.placeholder.com/1200x600?text=EcoTrack+AI+Dashboard)

## Features

- 🌍 **Carbon Footprint Calculator**: Converts daily activities into CO₂ emissions (kg).
- 🏆 **Eco Score System**: Gamified 0–100 score indicating sustainability level.
- 📈 **Weekly Progress Analytics**: Visualizes 7-day carbon trends using dynamic charts.
- 🤖 **AI Sustainability Advisor**: Powered by Google Gemini, generating personalized reduction tips.
- 🌱 **Gamification**: Earn Eco Points and level up from "Eco Seedling" to "Earth Champion".
- 📋 **Activity History**: View logs of past activities and footprints.

## Tech Stack

- **Frontend**: React.js (Vite), CSS3 (Glassmorphism), Recharts (data viz), Axios
- **Backend**: Node.js, Express.js, Mongoose
- **Database**: MongoDB
- **AI Integration**: Google Generative AI (Gemini 1.5 Flash)

## Project Structure

```
eco-track-ai/
├── backend/                  # Node.js/Express API
│   ├── controllers/          # Route logic
│   ├── models/               # Mongoose schemas
│   ├── routes/               # Express router configs
│   └── utils/                # Carbon calculation logic
└── frontend/                 # React/Vite application
    ├── src/
    │   ├── components/       # Reusable UI components
    │   ├── pages/            # View components (Dashboard)
    │   └── utils/            # Axios API config
```

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB Database (Local or MongoDB Atlas)
- Google Gemini API Key

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
   **Update the`.env` file with your credentials:**
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   GEMINI_API_KEY=your_gemini_api_key
   CLIENT_URL=http://localhost:5173
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
   *By default, `VITE_API_URL` points to `http://localhost:5000`.*
4. Start the Vite development server:
   ```bash
   npm run dev
   ```

## API Endpoints Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/activity` | Log a new daily activity |
| GET | `/api/activity/history` | Retrieve recent activity records |
| GET | `/api/activity/weekly` | Retrieve aggregated 7-day footprint data |
| POST | `/api/ai/suggestions` | Get AI-generated eco-friendly actions |
| GET | `/health` | Server health check |

## Deployment

- **Frontend**: Ready to be deployed on platforms like **Vercel** or **Netlify**.
- **Backend**: Ready to be deployed on platforms like **Render**, **Railway**, or **Heroku**. Ensure to set up the environment variables on your hosting provider.
- **Database**: Use **MongoDB Atlas** for database hosting.

## License
MIT License
