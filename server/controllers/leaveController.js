const Leave = require('../models/Leave');

// @desc    Submit a leave request
// @route   POST /api/leaves
// @access  Private
const submitLeave = async (req, res) => {
    const { startDate, endDate, type, notes } = req.body;

    try {
        // Check for max 8 employees on leave
        // Overlap logic: (StartA <= EndB) and (EndA >= StartB)
        const overlappingLeaves = await Leave.countDocuments({
            status: 'approved',
            $or: [
                { startDate: { $lte: new Date(endDate) }, endDate: { $gte: new Date(startDate) } }
            ]
        });

        if (overlappingLeaves >= 8) {
            return res.status(400).json({ message: 'Leave limit reached (Max 8 employees). Please choose another date.' });
        }

        const leave = await Leave.create({
            user: req.user.id,
            startDate,
            endDate,
            type,
            notes
        });

        res.status(201).json(leave);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all leaves
// @route   GET /api/leaves
// @access  Private (Admin: All, Employee: Own)
const getLeaves = async (req, res) => {
    try {
        if (req.user.role === 'admin') {
            const leaves = await Leave.find({}).populate('user', 'name employeeId');
            res.json(leaves);
        } else {
            const leaves = await Leave.find({ user: req.user.id });
            res.json(leaves);
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update leave status
// @route   PUT /api/leaves/:id
// @access  Private/Admin
const updateLeaveStatus = async (req, res) => {
    const { status } = req.body;
    try {
        const leave = await Leave.findById(req.params.id);

        if (leave) {
            // If approving, re-check limit to be safe
            if (status === 'approved') {
                const overlappingLeaves = await Leave.countDocuments({
                    status: 'approved',
                    _id: { $ne: leave._id }, // Exclude current
                    $or: [
                        { startDate: { $lte: leave.endDate }, endDate: { $gte: leave.startDate } }
                    ]
                });

                if (overlappingLeaves >= 8) {
                    return res.status(400).json({ message: 'Cannot approve. Leave limit reached for this period.' });
                }
            }

            leave.status = status;
            const updatedLeave = await leave.save();
            res.json(updatedLeave);
        } else {
            res.status(404).json({ message: 'Leave request not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { submitLeave, getLeaves, updateLeaveStatus };
