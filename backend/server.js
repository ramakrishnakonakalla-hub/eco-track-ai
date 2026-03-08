const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const activityRoutes = require('./routes/activityRoutes');
const aiRoutes = require('./routes/aiRoutes');

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:5173','http://localhost:5174'],
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root route (for testing backend)
app.get('/', (req, res) => {
  res.send('🌿 EcoTrack AI Backend Running');
});

// Routes
app.use('/api/activity', activityRoutes);
app.use('/api/ai', aiRoutes);

// Health check route
app.get('/health', (req, res) => {
  res.json({
    status: 'EcoTrack AI Backend is running 🌿',
    timestamp: new Date()
  });
});

// MongoDB Connection
const connectDB = async () => {
  try {
    let uri = process.env.MONGO_URI;

    if (!uri || uri.includes('redacted')) {
      console.log('⚠️ Using mongodb-memory-server for local testing');
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongoServer = await MongoMemoryServer.create();
      uri = mongoServer.getUri();
    }

    const conn = await mongoose.connect(uri);

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);

  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

// Server start
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🌿 EcoTrack AI Server running on port ${PORT}`);
  });
});