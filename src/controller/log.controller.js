const Log = require('../models/Log');

const getAllLogs = async (req, res) => {
    try {
        const { accountId, destinationId, status } = req.query;
        let query = {};

        if (accountId) {
            query.account_id = accountId;
        }
        if (destinationId) {
            query.destination_id = destinationId;
        }
        if (status) {
            query.status = status;
        }

        const logs = await Log.find(query).populate('account_id').populate('destination_id');
        res.status(200).json({ success: true, logs });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { getAllLogs }
