import React from 'react'
import { useState } from 'react'

const State = () => {

    const [first, setfirst] = useState(0)

    function val(){
        setfirst(first+1);
    }
  return (
    <div>

        <h1>Counter : {first}</h1>
        <button onClick={val}>Click</button>
    </div>
  )
}

export default State