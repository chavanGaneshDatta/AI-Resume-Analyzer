const jwt = require('jsonwebtoken')
const tokenBlacklistModel = require('../models/tokenBlacklist.model')

/**
 * @name authUser
 * @desc Middleware to authenticate user using JWT token
 * @access Private
 */

async function authUser(req, res, next) {
    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({ message: 'Token not provided' })
    }

    const blacklistedToken = await tokenBlacklistModel.findOne({ token })

    if (blacklistedToken) {
        return res.status(401).json({ message: 'Token is invalid' })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded
        next()
    } catch (error) {
        return res.status(401).json({ message: 'Invalid token' })
        }
}

module.exports = {
    authUser
}