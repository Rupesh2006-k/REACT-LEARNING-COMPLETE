import React from 'react'
import {Link} from 'react-router-dom'
const Hader = () => {
  return (
    <div  className=' absolute top-0 left-0 bg-red-400 w-[250px] flex p-4 flex-col justify-between  h-full'>
   <h1 className='text-5xl'>Sheryians</h1>
   <div className='flex flex-col gap-8 text-3xl'>
    <Link to='/' >Home</Link>
    <Link to='/about' >About</Link>
    <Link to='/blog' >Blog</Link>
    <Link to='/contact' >Contact</Link>
    <Link to='/cources' >Cources</Link>
   </div>
    </div>
  )
}

export default Hader