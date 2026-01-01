const express = require('express');
const router = express.Router();
const { submitLeave, getLeaves, updateLeaveStatus } = require('../controllers/leaveController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(protect, getLeaves).post(protect, submitLeave);
router.route('/:id').put(protect, admin, updateLeaveStatus);

module.exports = router;
