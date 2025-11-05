import React from 'react'

const Props = ({ option, result }) => {
  return (
    <div id="container">
      <h1>Name : {option[0]}</h1>
      <h1>Name : {option[3]}</h1>
      <h1>Result : {result.a}</h1>
      <h1>Result : {result.c}</h1>
      <h1>Result : {result.b}</h1>
    </div>
  )
}

export default Props
