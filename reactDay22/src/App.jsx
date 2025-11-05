/** @format */

import React, { useCallback, useState } from "react";
import Child from "./Child";

const App = () => {
  const [count, setCount] = useState(0);
  const [min, setmin] = useState(10)

  let handle = useCallback(() => {
    console.log("clicked function");
  }, [min]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="mb-6 text-3xl font-bold">Counter App</h1>

      <p className="mb-4 text-xl">Count: {count}</p>

      <button
        onClick={() => setCount(count + 1)}
        className="px-6 py-2 font-semibold text-white transition bg-blue-500 rounded-lg shadow-md hover:bg-blue-600"
      >
        Increase
      </button>
      <Child handle={handle} />
      <h1>min : {min}</h1>
      <button onClick={()=>setmin(min- 1)}>Decrease value </button>
    </div>
  );
};

export default App;
