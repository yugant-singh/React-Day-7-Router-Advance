import React from 'react'
import { useNavigate } from 'react-router-dom'

const Footer = () => {
  const navigate =    useNavigate()
  return (
    <div className='flex justify-between items-center bg-pink-600    p-5'>
        <h4 className='text-4xl'>Sheriyans </h4>
        <button onClick={()=>{
            navigate("/cources")
        }} className='px-4 py-3 w-fit text-2xl rounded-2xl m-3 active:scale-95  bg-emerald-600'>Explore Courses</button>
    </div>
  )
}

export default Footer