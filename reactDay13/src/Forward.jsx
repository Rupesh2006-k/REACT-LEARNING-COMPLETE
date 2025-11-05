/** @format */

import React, { forwardRef } from "react";

const Forward = forwardRef((props , ref) => {
    
    return <div>
        Forward
    <input type="text " placeholder="Enter somthing here " ref={ref} />
    </div>;
});
export default Forward;


/*

import React, { useRef } from 'react'
import Forward from './Forward'

const App = () => {

  const first = useRef(null);
  console.log(first);

  function abc(){
    first.current.style.color = "red"
    first.current.value = "hello from react"
    first.current.type = "password"
    first.current.focus()
    
  }
  return (
    <div>App
      <Forward ref={first}/>
      <button onClick={abc}>Click here</button>
    </div>
  )
}

export default App
 */