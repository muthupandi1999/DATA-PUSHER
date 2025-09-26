const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({

    event_id: {
        type: String,
        required: true,
        unique:true
    },
    account_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Account',
        required: true
    },
    destination_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Destination',
        required: true
    },

    received_timestamp: {
        type:Date,
        default: Date.now(),
    },
    processed_timestamp: {
        type: Date,
    },
    received_data: {
        type: mongoose.Schema.Types.Mixed
    },
    status: {
        type: String,
        enum: ["success", "failed"]
    }

}, { timeStamp: { createdAt: 'created_at', updatedAt: 'updated_at' } });

module.exports = mongoose.model('Log', logSchema)