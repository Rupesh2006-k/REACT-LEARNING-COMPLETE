import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Courses = () => {
  return (
    <div>
      <div className="flex gap-5">
        <Link to="java">Java</Link>
        <Link to="webdev">Webdev</Link>
        <Link to="frontend">Frontend</Link>
        <Link to="dsa">DSA</Link>
        <Link to="/" className='bg-red-300 p-3 rounded-xl'>Back to home</Link>
      </div>
      
      {/* Nested routes yaha render honge */}
      <Outlet />
    </div>
  )
}

export default Courses
