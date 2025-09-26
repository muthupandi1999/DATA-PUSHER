const User = require("../model/user");
const Role = require("../model/role")
const jwt = require('jsonwebtoken')
const BlockedToken = require("../model/tokenBlocklist");
const { jwtSecret, jwtExpiry } = require("../middleware/auth")
const createUser = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ success: false, message: "Missing fields" })
    }

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ success: false, message: "User exists" });

    const isAdmin = (await User.countDocuments()) === 0;
    console.log("isAd", isAdmin)
    console.log("tolr", await Role.find())
    const role = await Role.findOne({ 'role_name': isAdmin ? "Admin" : "User" })
    console.log(role)

    if (!role) {
        return res.status(400).json({ success: false, message: "Roles not found" })
    }

    const user = new User({ email, password, role: role._id });
    await user.save();

    return res.status(201).json({ success: true, message: "User Created", data: user })
}

const loginUser = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ success: false, message: "Missing credentials" })
    }

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ success: false, message: "Invalid credentials" });

    const checkPassword = await user.comparePassword(password);
    if (!checkPassword) {
        return res.status(401).json({ message: 'Invalid credentials' })
    };

    const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, jwtSecret, { expiresIn: jwtExpiry });

    res.status(200).json({ success: true, token })
}

const userLogout = async (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(400).json({ success: false, message: "Token Missing" })
    }
    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, jwtSecret);
        const expiredAt = new Date(decoded.exp * 1000);
        await BlockedToken.create({ token, expires_at: expiredAt });
        return res.status(200).json({ success: true, message: "User Logged Out" })
    } catch (error) {
        return res.status(400).json({ success: false, message: "Invalid Token" })
    }

}

module.exports = { userLogout, createUser, loginUser }
