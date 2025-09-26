const { body, validationResult } = require('express-validator');

const handleErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, message: "Invalid data" || errors })
    }
    next();
}

const registerValidator = [
    body('email').isEmail(),
    body('password').isLength({ min: 6 }),
    handleErrors
]

const loginValidator = [
    body('email').isEmail(),
    body('password').exists(),
    handleErrors
]

const accountCreate = [
    body('account_id').notEmpty(),
    body('account_name').notEmpty(),
    handleErrors
]

const destinationCreate = [
    body('account_id').notEmpty(),
    body('url').isURL(),
    body('http_method').isIn(["GET", "POST", "PATCH", "DELETE", "PUT"]),
    body('headers').isArray({ min: 1 }),
    handleErrors
]

module.exports = { registerValidator, loginValidator, accountCreate, destinationCreate }