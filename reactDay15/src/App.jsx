import React from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Cources from './components/Cources'
import Blog from './components/Blog'
import About from './components/About'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <div>
      <Navbar/>
      <hr /><br /><br /><br />
      <Routes >
<Route path='/' element={<Home/>}/>
<Route path='/blog' element={<Blog/>}/>
<Route path='/cources' element={<Cources/>}/>
<Route path='/about' element={<About/>}/>

      </Routes>
    </div>
  )
}

export default App