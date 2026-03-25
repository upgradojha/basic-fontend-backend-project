import React, { useState, useEffect } from 'react'
import axios from 'axios'

const Feed = () => {
  const [posts, setPosts] = useState([
   {
  "_id": {
    "$oid": "69c345607ed276e2f30407c6"
  },
  "image": "https://ik.imagekit.io/upgradojha/Image_s9U6-W_L_.jpg",
  "caption": "Caption for my post",
  "__v": 0
}
  ])

  useEffect(() => {
    axios.get("http://localhost:3000/post")
    .then((res)=>{
      // console.log(res.data)
      setPosts(res.data.posts)
    })
  
  }, [])
  
  return (
    <section className="min-h-screen bg-gray-100 p-4 flex justify-center">
      <div className="w-full max-w-md space-y-4">
        
        {posts.length > 0 ? (
          posts.map((post) => (
            <div
              key={post._id.$oid}
              className="bg-white rounded-xl shadow p-3"
            >
              <img
                src={post.image}
                alt=""
                className="w-full h-60 object-cover rounded-lg"
              />
              <p className="mt-2 text-xl text-green-950 font-semibold">
                {post.caption}
              </p>
            </div>
          ))
        ) : (
          <h1 className="text-center text-gray-500">
            Posts not found
          </h1>
        )}

      </div>
    </section>
  )
}

export default Feed