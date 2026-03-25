const mongoose = require('mongoose')

//created a connectDB fuction and use it in the Server.js 
async function connectDB() {
    await mongoose.connect(process.env.MONGO_URI)
    console.log("Connected to DB")
}

module.exports = connectDB