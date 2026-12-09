const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log('================================');
        console.log('KET NOI MONGODB THANH CONG');
        console.log('================================');

    } catch (error) {
        console.error('Loi ket noi MongoDB:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;