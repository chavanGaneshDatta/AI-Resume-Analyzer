const mongoose = require('mongoose')

const tokenBlacklistSchema = new mongoose.Schema({
    token: {
        type: String,
        required: [true, 'Token is required']
    }
})

module.exports = mongoose.model('tokenBlacklist', tokenBlacklistSchema)