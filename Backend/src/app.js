const express = require('express')
const cookieParser = require('cookie-parser')
const app = express()
const authRouter = require('./routes/auth.routes')
const interviewRouter = require('./routes/interview.routes')
const cors = require('cors')

app.use(express.json())
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
}))
app.use(cookieParser())
app.use('/api/auth', authRouter)
app.use('/api/interview', interviewRouter)

app.get('/', (req, res) => {
    console.log('/GET request')
    res.end("hello")
})

module.exports = app