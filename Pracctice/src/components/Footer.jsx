import React from 'react'
import { useContext } from 'react'
import { DataContext } from '../Contexts/Contextapi'

const Footer = () => {

  let fot = useContext(DataContext)
  return (
    <div>Footer {fot}</div>
  )
}

export default Footer