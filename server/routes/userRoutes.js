const express = require('express');
const router = express.Router();
const { getUsers, registerUser, updateUser } = require('../controllers/userController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(protect, admin, getUsers).post(protect, admin, registerUser);
router.route('/:id').put(protect, updateUser); // Add logic to restrict self-update vs admin-update if needed

module.exports = router;
