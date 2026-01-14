import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='h-22 w-screen text-white  bg-red-800 flex justify-between items-center p-3'>
      <h4 className='text-3xl p-3'>Sheriyans</h4>
      <div className="flex gap-10 p-6 items-center text-2xl">
        <Link to="/">Home</Link>
        <Link to="/about" >About</Link>
        <Link to="/cources" >Cources</Link>
        <Link to="/contact" >Contact</Link>
         <Link to="/dashboard" >Dashboard</Link>
        
      </div>
    </div>
  )
}

export default Navbar