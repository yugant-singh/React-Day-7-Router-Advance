import React from 'react'
import {Link, Outlet} from 'react-router-dom'
const Dashboard = () => {
  return (
    
    <div className='h-screen w-screen text-white flex flex-col gap-10 justify-center items-center bg-black'>
        <h1 className='text-6xl '>Sheriyans Dashboard  Page</h1>
        <div className='flex gap-10 items-center'>
           <Link to="profile" className='text-3xl p-3 text-red-500 underline '>Profile</Link>
           <Link to="setting" className='text-3xl p-3 text-red-500 underline '>Setting</Link> 
        </div>
        <Outlet/>
    </div>
  )
}

export default Dashboard