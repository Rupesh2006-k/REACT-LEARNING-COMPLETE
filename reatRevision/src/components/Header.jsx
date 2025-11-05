import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div className='h-[10vh] bg-teal-300 flex justify-between items-center px-5'>
      <h1 className='text-3xl '>Sheryians</h1>
      <div className='flex items-center justify-between gap-20 text-2xl'>
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/contact'>Contact</Link>
        <Link to='/product'>Product</Link>
        <Link to='/services'>Services</Link>
      </div>
    </div>
  )
}

export default Header