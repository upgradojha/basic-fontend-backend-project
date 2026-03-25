import axios from 'axios'
import React  from 'react'
import { useNavigate } from 'react-router-dom'



const CreatePosts = () => {

const navigate = useNavigate() //don't use new here its not a constructore function it's a react hook

const handleSubmit = async (e) => {
  e.preventDefault()

   const formData = new FormData(e.target) //use new F{capital } FormData(e.target)
   axios.post("http://localhost:3000/creat-post", formData)
  .then((res)=>{
    console.log(res)
     navigate("/feed") 
    
  })
    .catch((err)=>{
     console.error(err)
    })
}


  return (
 <div className="flex items-center justify-center min-h-screen bg-gray-100">
  <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-md w-full max-w-md space-y-4" >

    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Upload Image
      </label>
      <input 
        type="file" 
        name="image" 
        id="image" 
        accept="image/*"
        className="w-full text-sm text-gray-500 
               file:mr-4 file:py-2 file:px-4 
               file:rounded-lg file:border-0 
               file:text-sm file:font-semibold 
               file:bg-blue-50 file:text-blue-700 
               hover:file:bg-blue-100 cursor-pointer"
      />
    </div>

    <div>
      <input 
        type="text" 
        placeholder="Enter caption" 
        required
        name='caption'
        className="w-full px-4 py-2 border border-gray-300 rounded-lg 
               focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>

    <button 
      type="submit"
      className="w-full bg-blue-500 text-white py-2 rounded-lg 
             hover:bg-blue-600 transition duration-200 font-medium"
    >
      Submit
    </button>

  </form>
</div>
  )
}

export default CreatePosts