const express = require('express');
const router = express.Router();
const { createActivity, getHistory, getWeekly } = require('../controllers/activityController');

router.post('/', createActivity);
router.get('/history', getHistory);
router.get('/weekly', getWeekly);

module.exports = router;
