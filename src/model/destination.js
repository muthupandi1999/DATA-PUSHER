const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema({
    account_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Account',
        required: true
    },
    url: {
        type: String,
        required: true,
    },
    http_method: {
        type: String,
        required: true,
        enum: ["POST", "PUT", "PATCH", "GET", "DELETE"]
    },
    headers: { type: Object },
    created_by: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    updated_by: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
}, { timeStamp: { createdAt: 'created_at', updatedAt: 'updated_at' } });

destinationSchema.index({ account_id: 1 })

module.exports = mongoose.model('Destination', destinationSchema)