import React, { useContext } from 'react'
import { DataContex } from '../context/UserContext'

const Contact = () => {
  let ans = useContext(DataContex)
  return (
    <div className='flex items-center justify-center w-full h-screen'>
        <h1 className='text-5xl text-black'>Contact page</h1>
        <h1>{ans.hera}</h1>
    </div>
  )
}

export default Contact