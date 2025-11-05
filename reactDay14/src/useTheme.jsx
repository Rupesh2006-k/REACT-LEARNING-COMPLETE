import React, { useState } from 'react'

const useTheme = () => {

const [theme, setTheme] = useState("light")

let toggle = ()=>{
    setTheme((prev)=>(prev === "light" ? "dark" :"light"))
}

  return [theme , toggle]
}

export default useTheme

/*

import React from "react";
import useTheme from "./useTheme";

const App = () => {
  // call the hook like a function
  // const [theme, toggle] = useTheme();
  let [theme , toggle] = useTheme();

  return (
    <div>
      <h1>Current Theme: {theme}</h1>
      <button onClick={toggle}>Toggle Theme</button>
    </div>
  );
};

export default App;

*/