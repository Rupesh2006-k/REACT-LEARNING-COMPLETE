import React from 'react'
import { useContext } from 'react'
import { DataContext } from '../Contexts/Contextapi'

const Header = () => {
let data = useContext(DataContext)
  
  return (
    <div>Header {data}</div>
  )
}

export default Header