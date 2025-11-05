import React from 'react'
import {Link} from 'react-router-dom'
const Hader = () => {
  return (
    <div className='flex absolute left-0 top-0 flex-col justify-between w-[200px] h-screen p-6 text-xl text-white bg-emerald-600 '>
        <h1>Sheryians</h1>
        <div className='flex flex-col gap-8'>

            <Link to="/ " >Home</Link>
            <Link to="/about" >About</Link>
            <Link to="/cources" >Cources</Link>
            <Link to="/contact" >Contact</Link>
        </div>
    </div>
  )
}

export default Hader