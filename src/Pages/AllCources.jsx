import React from 'react'
import { useParams } from 'react-router-dom'

const AllCources = () => {
    const params = useParams()
    
    
  return (
    <div className='h-screen w-screen text-white flex justify-center items-center bg-black'>
        <h1 className='text-6xl '>Sheriyans {params.id} Cources Pages</h1>
    </div>
  )
}

export default AllCources