const express = require('express');
const { validateToken, admin, hasAccountAccess } = require("../middleware/auth");
const { createAccountMember, updateAccountMember, deleteAccountMember, getAccountMember, getAllAccountMember } = require('../controller/accountMember.controller');
const { create } = require('../model/role');
const { createDestination, getAllDestination, updateDestination } = require('../controller/destination.controller');

const router = express.Router();


router.post('/accounts/:accountId/create', validateToken, hasAccountAccess, createDestination)
router.get('/accounts/:accountId', validateToken, getAllDestination)
router.delete('/:id', validateToken, admin, deleteAccountMember)
router.put('/:id', validateToken, updateDestination)


module.exports = router;