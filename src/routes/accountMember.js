const express = require('express');
const { validateToken, admin } = require("../middleware/auth");
const { updateAccountMember, deleteAccountMember, getAccountMember, getAllAccountMember } = require('../controller/accountMember.controller');

const router = express.Router();


router.put('/accountMember/:id', validateToken, updateAccountMember)
router.delete('/accountMember/:id', validateToken, admin, deleteAccountMember)
router.get('/accountMember/:id', validateToken, getAccountMember)
router.get('/:accountId/accountMembers', validateToken, getAllAccountMember)


module.exports = router;