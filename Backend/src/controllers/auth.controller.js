const userModel = require('../models/user.model')
const tokenBlacklistModel = require('../models/tokenBlacklist.model')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

/**
 * @name registerUserController
 * @route POST /auth/register
 * @desc Register a new user
 * @access Public
 */

async function registerUser(req, res) {
    const { username, email, password } = req.body

    if(!username || !email || !password) {
        return res.status(400).json({ message: 'Username, email, and password are required' })
    }

    const isUserExists = await userModel.findOne({
        $or: [ { username }, { email } ]
    })

    if(isUserExists) {
        return res.status(400).json({
            message: 'User with this name or email already exists'
        })
    }

    const hash = await bcrypt.hash(password, 10)

    const newUser = await userModel.create({
        username, 
        email, 
        password: hash
    })

    const token = jwt.sign(
        { id: newUser._id, username: newUser.username }, 
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
    )

    res.cookie('token', token)

    res.status(201).json({
        message: 'User registered successfully',
        user: {
            id: newUser._id,
            username: newUser.username,
            email: newUser.email
        }
    })

}

/**
 * @name loginUserController
 * @route POST /auth/login
 * @desc Login a user
 * @access Public
 */

async function loginUserController(req, res) {
    const { email, password } = req.body
    if (!email || !password) 
        return res.status(400).json({ message: 'Email and password are required' })

    const user = await userModel.findOne({ email })

    if(!user) {
        return res.status(400).json({
            message: 'Invalid email or password'
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if(!isPasswordValid) {
        return res.status(400).json({
            message: 'Invalid email or password'
        })
    }

    const token = jwt.sign({ id: user._id, username: user.username }, 
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
    )

    res.cookie('token', token)

    return res.status(200).json({
        message: "Login Successful",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}

/**
 * @name logoutUserController
 * @route GET /auth/logout
 * @desc Logout a user
 * @access Public
 */

async function logoutUserController(req, res) {
    if(!req.cookies.token) {
        return res.status(400).json({ message: 'No user is currently logged in' })
    }  

    res.clearCookie('token')
    await tokenBlacklistModel.create({ token: req.cookies.token })

    return res.status(200).json({ message: 'Logout successful' })
}    

/**
 * @name getMeController
 * @route GET /auth/get-me
 * @desc Get the current logged in user's details
 * @access Private
 */

async function getMeController(req, res) {
    const user = await userModel.findById(req.user.id)

    res.status(200).json({
      message: 'User details fetched successfully',
      user: {
        id: user._id,
        username: user.username,
        email: user.email
      }  
    })
}

module.exports = { 
    registerUser,
    loginUserController,
    logoutUserController,
    getMeController
}