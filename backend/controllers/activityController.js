const Activity = require('../models/Activity');
const { calculateCarbon } = require('../utils/carbonCalculator');

/**
 * POST /api/activity
 * Log a new daily activity and calculate carbon footprint
 */
const createActivity = async (req, res) => {
  try {
    const { transportType, electricityUsage, foodHabit } = req.body;

    // Validate required fields
    if (!transportType || electricityUsage === undefined || !foodHabit) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    const { carbonFootprint, ecoScore } = calculateCarbon(
      transportType,
      parseFloat(electricityUsage),
      foodHabit
    );

    const activity = new Activity({
      transportType,
      electricityUsage: parseFloat(electricityUsage),
      foodHabit,
      carbonFootprint,
      ecoScore,
    });

    await activity.save();

    res.status(201).json({
      message: 'Activity logged successfully! 🌿',
      activity,
    });
  } catch (error) {
    console.error('createActivity error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * GET /api/activity/history
 * Retrieve the most recent 20 activity records
 */
const getHistory = async (req, res) => {
  try {
    const activities = await Activity.find()
      .sort({ timestamp: -1 })
      .limit(20);

    res.json({ activities });
  } catch (error) {
    console.error('getHistory error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

/**
 * GET /api/activity/weekly
 * Return aggregated carbon footprint for each of the last 7 days
 */
const getWeekly = async (req, res) => {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const weekly = await Activity.aggregate([
      {
        $match: { timestamp: { $gte: sevenDaysAgo } },
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$timestamp' },
          },
          totalCarbon: { $sum: '$carbonFootprint' },
          avgEcoScore: { $avg: '$ecoScore' },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // Fill in missing days with 0
    const result = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const found = weekly.find((w) => w._id === dateStr);
      result.push({
        date: dateStr,
        totalCarbon: found ? parseFloat(found.totalCarbon.toFixed(2)) : 0,
        avgEcoScore: found ? Math.round(found.avgEcoScore) : 0,
        count: found ? found.count : 0,
      });
    }

    res.json({ weekly: result });
  } catch (error) {
    console.error('getWeekly error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { createActivity, getHistory, getWeekly };
