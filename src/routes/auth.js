const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../model/user');
const BlockedToken = require("../model/tokenBlocklist");
const { jwtSecret } = require("../middleware/auth");
const { createUser, loginUser, userLogout } = require('../controller/auth.controller');

const router = express.Router();


router.post('/register', createUser)
router.post('/login', loginUser)
router.post('/logout', userLogout);

module.exports = router;