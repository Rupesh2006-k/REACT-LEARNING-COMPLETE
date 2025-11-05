import React, { useContext } from 'react'
import { DataContex } from '../context/UserContext'

const About = () => {
  let ans = useContext(DataContex)
  return (
    <div className='flex items-center justify-center w-full h-screen'>
        <h1 className='text-5xl text-black'>About page</h1>
        {ans.arr.map((e)=>{
          return <span key={e}>
             <p>{e}</p>
          </span>
        })}
    </div>
  )
}

export default About