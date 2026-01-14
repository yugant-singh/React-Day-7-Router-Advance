import React from 'react'
import { useParams } from 'react-router-dom'

const Detail = () => {
    const params = useParams()
    console.log(params);
    
  return (
   <div className='h-screen w-screen text-white flex justify-center items-center bg-black'>
        <h1 className='text-6xl '>Sheriyans {params.id} detail Page</h1>
    </div>
  )
}

export default Detail