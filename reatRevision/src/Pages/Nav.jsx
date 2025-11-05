import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Nav = () => {

   let val =  useNavigate()
  return (
    <div className='h-[10vh] bg-teal-800 flex justify-between items-center px-5'>
     <button
     onClick={()=>val('/')}
     className='bg-zinc-300'>Return to Home </button>
     <button
          onClick={()=>val(-1)}
     className='bg-zinc-300'>Next</button>
     <button
          onClick={()=>val(+1)}
     className='bg-zinc-300'>go Back</button>
    </div>
  )
}

export default Nav