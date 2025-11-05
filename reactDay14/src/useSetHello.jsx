import { useState } from 'react'

const useSetHello = () => {
  const [hello, setHello] = useState("Hello")

  let result = (param) => {
    setHello(param)   // jo bhi value mile, set kar do
  }

  return [hello, result]
}

export default useSetHello


/*
import React from 'react'
import useSetHello from './useSetHello'

const App = () => {
  let [prev, ans] = useSetHello()

  return (
    <div>
      <h1>{prev}</h1>
      <button onClick={() => ans("msg from shery")}>
        Change Message
      </button>
    </div>
  )
}

export default App
 */