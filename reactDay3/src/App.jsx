import React, { useState } from 'react'

const App = () => {


  const [first, setfirst] = useState(0)
  return (
    <div>
      <h1>Number is {first}</h1>
      <button onClick={function(){ setfirst(first + 10)}}>Increment </button>
      <button onClick={function(){ setfirst(first - 10)}}>Decrement </button>
    </div>
  )
}

export default App