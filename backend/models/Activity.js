const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  transportType: {
    type: String,
    enum: ['car', 'bike', 'bus', 'walking'],
    required: true,
  },
  electricityUsage: {
    type: Number,
    required: true,
    min: 0,
  },
  foodHabit: {
    type: String,
    enum: ['vegetarian', 'meat'],
    required: true,
  },
  carbonFootprint: {
    type: Number,
    required: true,
  },
  ecoScore: {
    type: Number,
    required: true,
    min: 0,
    max: 100,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

// Index for efficient date-range queries
activitySchema.index({ timestamp: -1 });

module.exports = mongoose.model('Activity', activitySchema);
