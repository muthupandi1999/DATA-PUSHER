const express = require('express');
const User = require('../model/user');
const { validateToken, authorizeRoles, hasAccountAccess } = require("../middleware/auth");
const Account = require('../model/account');
const Destination = require('../model/destination');

const createDestination = async (req, res) => {
    const { account_id, url, http_method, headers, } = req.body;
    const { accountId } = req.params;

    const account = await Account.findOne({ account_id });
    if (!account) return res.status(400).json({ success: false, message: "Account not found" });

    const destination = new Destination({
        account_id: accountId,
        url,
        http_method,
        headers,
        created_by: req.user._id,
        updated_by: req.user._id
    })
    await destination.save();

    return res.status(201).json({ success: true, data: destination })

}

const updateDestination = async (req, res) => {
    const destination = await Destination.findById(req.params.id).populate('account_id');
    if (!destination) {
        return res.status(404).json({ success: false, message: "Not Found" })
    }

    const accountId = destination.account_id._id;
    req.params.accountId = accountId; 
    await hasAccountAccess(req, res, async () => {
        const updatedDestination = await Destination.findByIdAndUpdate(
            req.params.id,
            { ...req.body, updatedBy: req.user._id, updatedAt: Date.now() },
            { new: true}
        );
        res.status(200).json({ success: true, destination: updatedDestination });
    });

    let updateDestination = await Destination.findByIdAndUpdate(req.params.id, req.body, { new: true });

    return res.status(200).json({ success: true, message: "Destination Updated Successfully", data: updateDestination })
}

const deleteDestination = async (req, res) => {
    const destination = await Destination.findById(req.params.id);
    if (!destination) {
        return res.status(404).json({ success: false, message: "Not Found" })
    }

    let deleteDestination = await Destination.findByIdAndDelete(req.params.id);

    return res.status(200).json({ success: true, message: "Destination Deleted Successfully" })
}

const getAllDestination = async (req, res) => {
    try {
        const { accountId } = req.params;
        const { search, index = 1, limit = 10 } = req.query;
        let matchQuery = {};
        if (accountId) {
            matchQuery.account_id = accountId
        }
        if (search && search != "") {
            let regex = new RegExp(search, "i");
            let find = { $regex: regex };
            matchQuery = {
                $or: [{ 'account_id.account_name': find }, { url: find }],
            };
        }

        const destinations = await Destination.find(matchQuery)
            .populate('account_id')
            .skip((index - 1) * limit).limit(Number(limit));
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




module.exports = { createDestination, updateDestination, deleteDestination, getAllDestination }