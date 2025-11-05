import React from 'react'
import {Routes , Route} from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Cources from './pages/Cources'
import Hader from './Hader'
const App = () => {
  return (
    <div>
<Hader/>

      <Routes>
       <Route path='/' element={<Home/>}/>
       <Route path='/about' element={<About/>}/>
       <Route path='/contact' element={<Contact/>}/>
       <Route path='/cources' element={<Cources/>}/>
      </Routes>
    </div>

  )
}

export default App