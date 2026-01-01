const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    employeeId: { type: String, required: true, unique: true },
    role: { type: String, enum: ['admin', 'employee'], default: 'employee' },
    jobTitle: { type: String },
    department: { type: String },
    contactInfo: { type: String },
    photo: { type: String }, // URL to stored image
    currentStatus: { type: String, enum: ['On Duty', 'On Leave'], default: 'On Duty' },
    dutyLocation: { type: String },
    handoverTime: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
