const {ImageKit} = require('@imagekit/nodejs')

// instance of imagekit using new kepword and using the private key
const imagekit = new ImageKit({
privateKey : process.env.IMAGEKIT_PRIVATE_KEY
});

//creating a funtion of uploadFile takes the buffer as an input

/* 
await.imagekit.file.upload({
    file: buffer.toString("Base64"),
    fileName: "image.jpg"
})
*/
async function  uploadFile(buffer) {
  const result = await imagekit.files.upload({
    file: buffer.toString("Base64"),
    fileName: "Image.jpg"
  })

  //returning the result to be used in the app.js file
  return result
}
  module.exports = uploadFile