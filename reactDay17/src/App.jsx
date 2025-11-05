import React from 'react'
import UserList from './Components/UserList'
import UserAdd from './Components/UserAdd'
import Edituser from './Components/Edituser'
import { Routes, Route, Link } from 'react-router-dom'

const App = () => {
  return (
    <div>
      <Link to='/'>User List</Link> | <Link to='/add'>Add User</Link> 
      <h1>Edit user details </h1>
      <Routes>
        <Route path='/' element={<UserList/>}/>
        <Route path='/add' element={<UserAdd/>}/>
        <Route path='/edit' element={<Edituser/>}/>
      </Routes>
    </div>
  )
}

export default App