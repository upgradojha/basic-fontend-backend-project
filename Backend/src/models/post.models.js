const mongoose = require('mongoose')

//create schema for your DB first
const postSchema = new mongoose.Schema({
    image: String,
    caption: String
}) 


//create modeld using that DB 
//mongoose.models("DB_Collection_Name", DB_Schema)
const postModel = mongoose.model("posts", postSchema)

module.exports = postModel