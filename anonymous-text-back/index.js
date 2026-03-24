const express = require("express")
const cors = require('cors');
const app = express()
const connectDB = require('./config/db')
connectDB()

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({extended: false}))
app.use('/api/users', require('./routes/api/users'))
app.use('/api/message', require('./routes/api/message'))


app.listen(3001, (req, res) => {
    console.log("hello next day 2")
})
