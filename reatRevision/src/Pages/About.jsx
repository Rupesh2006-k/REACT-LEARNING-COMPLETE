import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const About = () => {
 let val = useNavigate()
 let {pathname} = useLocation()
 console.log(pathname);
 if(pathname){
  console.log("Hello ");
  
 }
 
  return (
    <div>
      <button 
      onClick={()=>val('/')}
      className='p-4 bg-teal-300 '>Retun to Home Page </button>
        <h1>About Pages</h1>
    </div>
  )
}

export default About