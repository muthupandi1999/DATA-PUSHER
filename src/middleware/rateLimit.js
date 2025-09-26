const rateLimit = require("express-rate-limit");

const rateLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 5,
    message: {
        success: false,
        message: "Too Many Requests, try again after sometime"
    }
})

module.exports = { rateLimiter }