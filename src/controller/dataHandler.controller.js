const Account = require('../model/account');
const { dataQueue } = require('../controller/queue.controller');
const { v4: uuidv4 } = require('uuid');

const incomingDataHandler = async (req, res) => {
    try {
        const appSecretToken = req.headers['cl-x-token'];
        const eventId = req.headers['cl-x-event-id'] || uuidv4();
        const receivedData = req.body;

        if (!appSecretToken) {
            return res.status(400).json({ success: false, message: 'CL-X-TOKEN header is missing' });
        }

        if (!Object.keys(receivedData).length) {
            return res.status(400).json({ success: false, message: 'Invalid data: body cannot be empty' });
        }

        const account = await Account.findOne({ app_secret_token: appSecretToken });
        if (!account) {
            return res.status(401).json({ success: false, message: 'Invalid app secret token' });
        }

        await dataQueue.add('processData', {
            eventId,
            accountId: account._id,
            receivedData,
            receivedTimestamp: new Date()
        });

        res.status(200).json({ success: true, message: 'Data Received' });

    } catch (error) {
        res.status(500).json({ success: false, message: 'Invalid Data' });
    }
};

module.exports = { incomingDataHandler }