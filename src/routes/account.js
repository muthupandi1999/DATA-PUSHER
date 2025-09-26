const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../model/user');
const BlockedToken = require("../model/tokenBlocklist");
const { jwtSecret, validateToken, authorizeRoles, admin } = require("../middleware/auth");
const { createUser, loginUser, userLogout } = require('../controller/auth.controller');
const { createAccount, updateAccount, deleteAccount, getAccount, getAllAccount } = require('../controller/account.controller');

const router = express.Router();


router.post('/create', validateToken, admin, createAccount)
router.put('/:id', validateToken, updateAccount)
router.delete('/:id', validateToken, admin, deleteAccount)
router.get('/:id', validateToken, getAccount)
router.get('/', validateToken, getAllAccount)


module.exports = router;