import React from 'react'
import { useSelector } from 'react-redux'

const Bcom = () => {
  const name = useSelector((state) => state.userName.value) // store se read kar rahe
  return (
    <div>{name}</div>
  )
}

export default Bcom
