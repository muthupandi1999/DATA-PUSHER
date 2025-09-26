const mongoose = require('mongoose');
const { v4: uuidV4 } = require('uuid')

const accountSchema = new mongoose.Schema({

    account_name: {
        type: String,
        required: true
    },
    app_secret_token: {
        type: String,
        unique: true,
        default: () => uuidV4()
    },
    website: {
        type: String,
        required: false
    },
    created_by: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    updated_by: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
}, { timeStamp: { createdAt: 'created_at', updatedAt: 'updated_at' } });

accountSchema.pre('remove', async function (next) {
    await this.model('Destination').deleteMany({ account_id: this._id });
    await this.model('AccountMember').deleteMany({ account_id: this._id });
    await this.model('Log').deleteMany({ account_id: this._id });
    next();
})

module.exports = mongoose.model("Account", accountSchema)
