const Schedule = require('../models/Schedule');

// @desc    Get schedule
// @route   GET /api/schedule
// @access  Private
const getSchedule = async (req, res) => {
    try {
        const schedule = await Schedule.find({}).populate('user', 'name');
        res.json(schedule);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create/Update schedule entry
// @route   POST /api/schedule
// @access  Private/Admin
const createSchedule = async (req, res) => {
    const { userId, date, shiftStart, shiftEnd, location } = req.body;

    try {
        // Check if schedule exists for this user on this date? Or just add.
        // Usually schedule is one entry per day per user.
        // Let's assume add new.

        const schedule = await Schedule.create({
            user: userId,
            date,
            shiftStart,
            shiftEnd,
            location
        });

        res.status(201).json(schedule);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getSchedule, createSchedule };
