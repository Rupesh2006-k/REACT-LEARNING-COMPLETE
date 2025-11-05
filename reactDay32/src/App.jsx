/** @format */
import React, { useState, useCallback } from "react";
import Child from "./components/Child";

const App = () => {
  const [count, setCount] = useState(0);

  // ✅ Use functional update to avoid re-creating function every render
  const handleClick = useCallback(() => {
    setCount(prev => prev + 1); // prev ensures we don't depend on `count`
  }, [count]); // empty dependency array = stable reference

  return (
    <div>
      <h1>Count : {count}</h1>
      <button onClick={handleClick}>Increase Count</button>
      <br />
      <br />

      {/* ✅ Pass props to child */}
      <Child clicked="Click Me" handle={handleClick} />
    </div>
  );
};

export default App;
