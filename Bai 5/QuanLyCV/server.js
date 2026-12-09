require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'API QUAN LY CONG VIEC DANG HOAT DONG',
        author: 'Tran Quoc Huy',
        class: 'CD-CNTT18A'
    });
});

app.use('/api/tasks', taskRoutes);

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'API khong ton tai'
    });
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, '0.0.0.0', () => {
        console.log('================================');
        console.log('UNG DUNG QUAN LY CONG VIEC');
        console.log(`Server: http://localhost:${PORT}`);
        console.log('================================');
    });
};

startServer();