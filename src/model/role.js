const mongoose = require('mongoose');

const roleSchema = new mongoose.Schema({
    role_name: {
        type: String,
        required: true,
        enum: ["Admin", "User"]
    },

}, { timeStamp: { createdAt: 'created_at', updatedAt: 'updated_at' } });

module.exports = mongoose.model('Role', roleSchema)