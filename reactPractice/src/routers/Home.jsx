import React, { useContext } from 'react'
import { DataContex } from '../context/UserContext'

const Home = () => {
  let ans = useContext(DataContex)
  
  return (
    <div className='flex items-center justify-center w-full h-screen'>
        <h1 className='text-5xl text-black'>Home page </h1>
        <h2>{ans.namee}</h2>
        <h2>{ans.first}</h2>
    </div>
  )
}

export default Home