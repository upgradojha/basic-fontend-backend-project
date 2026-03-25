const express = require('express')
const postModel = require('./models/post.models')
const multer = require('multer')
const uploadFile = require('./services/storage.service')
const cors = require('cors')


const app = express()
app.use(cors())
//middlewares for json parsing
app.use(express.json())
//Middleware for working with images 
const upload = multer({Storage : multer.memoryStorage})

app.post('/creat-post', upload.single('image'), async(req , res)=>{
    //call upload file in servics => services.imagekit.js to upload file
    const result = await uploadFile(req.file.buffer)

    //contains a lot of different key value pairs
    console.log(result)
    const posts = await postModel.create({
        image: result.url, 
        caption: req.body.caption
    })

    res.status(201).json({
        message: "Post created successfully",
        posts
    }
    )
})

app.get('/post', async(req,res)=>{
    const posts = await postModel.find()
    // console.log(data)  return the whole data from the database
    res.status(200).json({
        message: "Here is your Posts",
        posts
    })
})

module.exports = app