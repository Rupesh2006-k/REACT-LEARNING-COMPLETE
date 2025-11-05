import React, { useState } from 'react'

const useToggle = (inti = true) => {
 
 
 const [toggle, setToggle] = useState(inti)

 let result = ()=> setToggle(prev => !prev)

    return [toggle , result]
}

export default useToggle

/*
import React from 'react';
import useToggle from './useToggle';

const App = () => {
  const [isDark, toggleTheme] = useToggle(false);

  return (
    <div>
      <h1>Current theme: {isDark ? "Dark" : "Light"}</h1>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
}

export default App;

*/