const express = require('express');
const router = express.Router();
const { incomingDataHandler } = require('../controller/dataHandler.controller');
const { rateLimiter } = require('../middleware/rateLimit');

router.post('/incomingData', rateLimiter, incomingDataHandler);

module.exports = router;