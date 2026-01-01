const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const importData = async () => {
    try {
        await User.deleteMany(); // Clear existing users

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('123456', salt);

        const adminUser = {
            name: 'Admin Supervisor',
            email: 'admin@redcrescent.sa',
            password: hashedPassword,
            employeeId: 'ADMIN001',
            role: 'admin',
            jobTitle: 'Supervisor',
            department: 'Management',
            contactInfo: '0500000000',
            currentStatus: 'On Duty'
        };

        await User.create(adminUser);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
