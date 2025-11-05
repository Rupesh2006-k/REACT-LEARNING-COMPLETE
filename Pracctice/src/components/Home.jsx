import React from 'react'
import { useContext } from 'react'
import { DataContext } from '../Contexts/Contextapi'

const Home = () => {
  let ans = useContext(DataContext)
  return (
    <div className='bg-red'>Home {ans} </div>
  )
}

export default Home