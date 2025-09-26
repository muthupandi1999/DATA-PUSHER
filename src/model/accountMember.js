const mongoose = require('mongoose');

const accountMemberSchema = new mongoose.Schema({
    account_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Account",
        required:true
    },
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required:true
    },
    role_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Role",
        required:true
    }

}, { timeStamp: { createdAt: 'created_at', updatedAt: 'updated_at' } });

module.exports = mongoose.model('AccountMember', accountMemberSchema)