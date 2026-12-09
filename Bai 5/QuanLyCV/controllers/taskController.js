const mongoose = require('mongoose');
const Task = require('../models/Task');

// KIEM TRA ID
const checkId = (id) => {
    return mongoose.Types.ObjectId.isValid(id);
};

exports.getTasks = async (req, res) => {
    try {
        const filter = {};

        if (req.query.status) {
            const statuses = ['pending', 'in-progress', 'completed'];

            if (!statuses.includes(req.query.status)) {
                return res.status(400).json({
                    success: false,
                    message: 'Trang thai khong hop le'
                });
            }

            filter.status = req.query.status;
        }

        if (req.query.priority) {
            const priorities = ['low', 'medium', 'high'];

            if (!priorities.includes(req.query.priority)) {
                return res.status(400).json({
                    success: false,
                    message: 'Muc do uu tien khong hop le'
                });
            }

            filter.priority = req.query.priority;
        }

        const tasks = await Task.find(filter).sort({
            createdAt: -1
        });

        res.status(200).json({
            success: true,
            total: tasks.length,
            data: tasks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

exports.getTaskById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!checkId(id)) {
            return res.status(400).json({
                success: false,
                message: 'ID khong hop le'
            });
        }

        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Khong tim thay cong viec'
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

exports.createTask = async (req, res) => {
    try {
        const {
            title,
            description,
            dueDate,
            priority,
            status
        } = req.body;

        const task = await Task.create({
            title,
            description,
            dueDate,
            priority,
            status
        });

        res.status(201).json({
            success: true,
            message: 'Them cong viec thanh cong',
            data: task
        });

    } catch (error) {
        if (
            error.name === 'ValidationError' ||
            error.name === 'CastError'
        ) {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

exports.updateTask = async (req, res) => {
    try {
        const { id } = req.params;

        if (!checkId(id)) {
            return res.status(400).json({
                success: false,
                message: 'ID khong hop le'
            });
        }

        const allowedFields = [
            'title',
            'description',
            'dueDate',
            'priority',
            'status'
        ];

        const updateData = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field];
            }
        }

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Khong co du lieu de cap nhat'
            });
        }

        const task = await Task.findByIdAndUpdate(
            id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Khong tim thay cong viec'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Cap nhat cong viec thanh cong',
            data: task
        });

    } catch (error) {
        if (
            error.name === 'ValidationError' ||
            error.name === 'CastError'
        ) {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

exports.deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        if (!checkId(id)) {
            return res.status(400).json({
                success: false,
                message: 'ID khong hop le'
            });
        }

        const task = await Task.findByIdAndDelete(id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Khong tim thay cong viec'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Xoa cong viec thanh cong',
            data: task
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};