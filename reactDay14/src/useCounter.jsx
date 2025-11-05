/** @format */

import React, { useState } from "react";

const useCounter = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };
  const reset = () => {
    setCount(0);
  };

  return {
    count,
    increment,
    decrement,
    reset,
  };
};

export default useCounter;


/*

import React from 'react'
import useCounter from './useCounter'

const App = () => {
 let {  count,increment,decrement, reset,} = useCounter()
  return (
    <>
      <h1>Total count : {count}</h1><br /><br />
      <button onClick={increment}> increment</button>
      <button onClick={decrement}>decrement</button>
      <button onClick={reset}>reset</button>
    </>
  )
}

export default App
*/