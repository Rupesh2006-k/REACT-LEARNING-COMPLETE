import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <div className='p-6 flex justify-between aign-center bg-blue-500 text-white'>
      Navbar
      <div className="right flex gap-6">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/service">Service</Link>
        <Link to="/courses">Courses</Link>
      </div>
    </div>
  )
}

export default Navbar
