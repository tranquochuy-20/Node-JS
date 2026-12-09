const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Tieu de khong duoc de trong'],
            trim: true,
            minlength: [3, 'Tieu de phai co it nhat 3 ky tu']
        },

        description: {
            type: String,
            required: [true, 'Mo ta khong duoc de trong'],
            trim: true
        },

        dueDate: {
            type: Date,
            required: [true, 'Thoi han khong duoc de trong']
        },

        priority: {
            type: String,
            enum: ['low', 'medium', 'high'],
            default: 'medium'
        },

        status: {
            type: String,
            enum: ['pending', 'in-progress', 'completed'],
            default: 'pending'
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Task', taskSchema);