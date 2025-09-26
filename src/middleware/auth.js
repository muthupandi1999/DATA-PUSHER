const jwt = require('jsonwebtoken');
const User = require('../model/user');
const BlockedToken = require("../model/tokenBlocklist");
require('dotenv').config();
const jwtSecret = process.env.JWT_SECRET || "secret";
const jwtExpiry = process.env.JWT_EXPIRES_IN || '1d';

const validateToken = async (req, res, next) => {

    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        console.log("req", req.headers.authorization)
        try {
            token = req.headers.authorization.split(' ')[1];
            console.log("safd", jwtSecret)
            const decode = jwt.verify(token, jwtSecret);
            req.user = await User.findById(decode.id).populate('role');
            console.log("decode", req.user)
            if (!req.user) {
                return res.status(401).json({ success: false, message: 'Not Authorized' })
            }
            console.log(req.user)
            next()
        } catch (error) {
            res.status(401).json({ success: false, message: "Not Authorized" })
        }

    }

    if (!token) {
        res.status(401).json({ success: false, message: "Not Authorized, No token" })
    }

};

const admin = (req, res, next) => {
    if (req.user && req.user.role.role_name === 'Admin') {
        next();
    } else {
        res.status(403).json({ success: false, message: "Not Authorized as an admin" })
    }
}

const hasAccountAccess = async (req, res, next) => {
    const { accountId } = req.params;
    const AccountMember = require('../model/accountMember');

    if (req.user.role.role_name === "Admin") {
        return next()
    }

    const isMember = await AccountMember.findOne({
        userId: req.user._id,
        account_id: accountId
    });

    if (isMember) {
        next();
    } else {
        res.status(403).json({ success: false, message: "Not authorized to access this account" })
    }
}
const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ success: false, message: 'Not Authorized' })
        };
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ success: false, message: 'Forbidden' })
        };
        next();
    }
};

module.exports = { validateToken, authorizeRoles, jwtSecret, jwtExpiry, hasAccountAccess, admin }