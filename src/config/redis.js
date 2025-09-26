const Redis = require('ioredis');

let client;

function createRedisClient() {
    if (!client) {
        client = new Redis({
            host: process.env.REDIS_HOST || '127.0.0.1',
            port: process.env.REDIS_PORT || 6379,
        });
        client.on('connect', () => console.log("Redis Connected"));
        client.on('error', (err) => console.error("Redis error", err))
    }

    return client;
}

module.exports = createRedisClient;