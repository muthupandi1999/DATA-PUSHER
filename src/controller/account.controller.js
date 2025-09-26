const express = require('express');
const User = require('../model/user');
const { validateToken, authorizeRoles } = require("../middleware/auth");
const Account = require('../model/account');
const AccountMember = require('../model/accountMember');
const Role = require('../model/role')

const createAccount = async (req, res) => {
    const { account_name, website } = req.body;



    const account = new Account({
        account_name,
        website,
        created_by: req.user._id,
        updated_by: req.user._id
    })
    await account.save();

    const adminRole = await Role.findOne({ role_name: "Admin" });

    await AccountMember.create({
        account_id: account._id,
        user_id: req.user._id,
        role_id: adminRole._id
    })

    return res.status(201).json({ success: true, data: account })

}

const updateAccount = async (req, res) => {
    const account = await Account.findById(req.params.id);
    if (!account) {
        res.status(404).json({ success: false, message: "Account not found" })
    }

    if (req.user.role.role_name !== "Admin") {
        const isMember = await AccountMember.findOne({ account_id: account._id, user_id: req.user._id });
        if (!isMember) {
            res.status(403).json({ success: false, message: "Not Authorized to access this account" })
        }
    }

    let updateAccount = await Account.findByIdAndUpdate(req.params.id, { ...req.body, updated_by: req.user._id, updated_at: Date.now() }, { new: true });

    return res.status(200).json({ success: true, message: "Account Updated Successfully", data: updateAccount })
}

const deleteAccount = async (req, res) => {
    const account = await Account.findById(req.params.id);
    if (!account) {
        return res.status(404).json({ success: false, message: "Not Found" })
    }
    await account.remove();

    return res.status(200).json({ success: true, message: "Account Deleted Successfully" })
}

const getAllAccount = async (req, res) => {
    try {
        const { search, index = 1, limit = 10 } = req.query;
        let matchQuery = {};
        if (search && search != "") {
            let regex = new RegExp(search, "i");
            let find = { $regex: regex };
            matchQuery = {
                $or: [{ account_name: find }, { website: find }],
            };
        }

        const accounts = await Account.find(matchQuery).skip((index - 1) * limit).limit(Number(limit));
        const total = await Account.countDocuments(matchQuery);
        res.status(200).json({
            success: true,
            data: accounts,
            total,
            index,
            limit
        })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }

}


const getAccount = async (req, res) => {
    try {
        const accountId = req.params.id;

        const account = await Account.findById(accountId);
        if (!account) {
            res.status(404).json({ success: false, message: "Account not found" })
        }

        if (req.user.role.role_name !== "Admin") {
            const isMember = await AccountMember.findOne({ account_id: account._id, user_id: req.user._id });
            if (!isMember) {
                res.status(403).json({ success: false, message: "Not Authorized to access this account" })
            }
        }
        res.status(200).json({
            success: true,
            data: account,
        })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }

}

module.exports = { createAccount, updateAccount, deleteAccount, getAccount, getAllAccount }