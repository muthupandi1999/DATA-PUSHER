const express = require('express');
const { getAllLogs } = require('../controller/log.controller');

const router = express.Router();


router.get('/getLogs', validateToken, getAllLogs)



module.exports = router;