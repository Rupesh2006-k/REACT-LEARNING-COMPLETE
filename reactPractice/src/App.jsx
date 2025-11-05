import React, { useContext, useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './routers/Home'
import About from './routers/About'
import Contact from './routers/Contact'
import Cources from './routers/Cources'
import Blog from './routers/Blog'
import Hader from './Hader'
import { DataContex, newContext } from './context/UserContext'

const App = () => {
  let newans = useContext(newContext)
  let data = useContext(DataContex)

  useEffect(() => {
    if (data) {
      data.setfirst("Rupesh kushwaha")
    }
  }, [data])

  if (newans) {
    console.log(newans.name)
    console.log(newans.age)
  }

  return (
    <div className='w-full h-screen text-white bg-zinc-500'>
      <Hader/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/blog' element={<Blog/>}/>
        <Route path='/cources' element={<Cources/>}/>
      </Routes>
    </div>
  )
}

export default App
