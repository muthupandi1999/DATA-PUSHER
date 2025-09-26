const Queue = require('bull');
const axios = require('axios');
const redisConfig = {
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT
};

const dataQueue = new Queue('data-processing', { redis: redisConfig });

const Destination = require('../model/destination');
const Log = require('../model/log');

dataQueue.process('processData', async (job) => {
    console.log("jobb", job)
    const { eventId, accountId, receivedData, receivedTimestamp } = job.data;
    
    const destinations = await Destination.find({ account_id: accountId });
    
    await Promise.all(destinations.map(async (destination) => {
        let status = 'failed';
        console.log("destination", destination)
        try {
            const response = await axios({
                method: destination.method,
                url: destination.url,
                headers: destination.headers,
                data: receivedData
            });

            console.log("response", response)

            if (response.status >= 200 && response.status < 300) {
                status = 'success';
            }
        } catch (error) {
            console.error(`Error forwarding data to ${destination.url}:`, error.message);
        } finally {
            await Log.create({
                event_id: eventId,
                account_id: accountId,
                destination_id: destination._id,
                received_timestamp: receivedTimestamp,
                processed_timestamp: new Date(),
                received_data: receivedData,
                status
            });
        }
    }));
});

// Optional: Listen for queue events
dataQueue.on('completed', (job) => {
    console.log(`Job ${job.id} completed!`);
});

dataQueue.on('failed', (job, err) => {
    console.log(`Job ${job.id} failed with error ${err.message}`);
});

module.exports = { dataQueue };