const express = require('express');
const router = express.Router();
const { getSchedule, createSchedule } = require('../controllers/scheduleController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(protect, getSchedule).post(protect, admin, createSchedule);

module.exports = router;
