const express = require('express');
const User = require('../model/user');
const { validateToken, authorizeRoles } = require("../middleware/auth");
const Account = require('../model/account');
const Destination = require('../model/destination');
const AccountMember = require("../model/accountMember");
const { getAccount } = require('./account.controller');



const updateAccountMember = async (req, res) => {
    const member = await AccountMember.findById(req.params.id);
    if (!member) {
        return res.status(404).json({ success: false, message: "Not Found" })
    }

    let updateAccountMember = await AccountMember.findByIdAndUpdate(req.params.id, req.body, { new: true });

    return res.status(200).json({ success: true, message: "AccountMember Updated Successfully", data: updateAccountMember })
}

const deleteAccountMember = async (req, res) => {
    const member = await AccountMember.findById(req.params.id);
    if (!member) {
        return res.status(404).json({ success: false, message: "Not Found" })
    }

    let deleteAccountMember = await AccountMember.findByIdAndDelete(req.params.id);

    return res.status(200).json({ success: true, message: "Account Member Deleted Successfully" })
}

const getAllAccountMember = async (req, res) => {
    try {
        const { search, index = 1, limit = 10 } = req.query;
        const { accountId } = req.params;

        if (req.user.role.role_name !== 'Admin') {
            const isMember = await AccountMember.findOne({ account_id: accountId, user_id: req.user._id });
            if (!isMember) {
                return res.status(403).json({ success: false, message: 'Not authorized to access this account' });
            }
        }
        let matchQuery = {};
        if (accountId) {
            matchQuery.account_id = accountId;
        }
        if (search && search != "") {
            let regex = new RegExp(search, "i");
            let find = { $regex: regex };
            matchQuery = {
                $or: [{ 'account_id.account_name': find }, { 'account_id.website': find }],
            };
        }

        const destinations = await AccountMember.find(matchQuery)
            .populate('account_id')
            .populate('user_id')
            .populate('role_id')
            .skip((page - 1) * limit).limit(Number(limit));
        const total = await Destination.countDocuments(matchQuery);
        res.status(200).json({
            success: true,
            data: destinations,
            total,
            index,
            limit
        })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }

}


const getAccountMember = async (req, res) => {
    try {
        const destinationId = req.params.id;

        const destination = await Destination.findById(destinationId)

        res.status(200).json({
            success: true,
            data: destination,
        })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }

}

module.exports = { updateAccountMember, deleteAccountMember, getAllAccountMember, getAccountMember }