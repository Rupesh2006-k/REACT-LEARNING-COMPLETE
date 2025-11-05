import React from 'react'
import {Link} from 'react-router-dom'
const Header = () => {


  return (
    <div id='nav'>
          <h1>sheryians</h1>
           <div className="right">
            <Link to ='/'>Home</Link>
            <Link to ='/product'>Product</Link>
            <Link to ='/services'>Services</Link>
            <Link to ='/about'>About</Link>
            
            
            
            </div>    
    </div>
  )
}

export default Header