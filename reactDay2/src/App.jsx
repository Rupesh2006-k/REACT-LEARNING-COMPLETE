import React, { useState } from 'react'

const App = () => {

  const [first, setfirst] = useState(0)
  return (
    <div>App
        <h1 className='px-4 py-3 text-5xl '>The number is {first}</h1>

        <button className='px-5 py-3 text-xl m-5 bg-green-500 text-white' >Increase </button>
    </div>
  )
}

export default App