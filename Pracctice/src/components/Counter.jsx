/** @format */

import React from "react";
import { useState } from "react";

const Counter = (props) => {
  const [val, setfirst] = useState(0);

  return (
    <>
      <h1>Counter {val} </h1>
      <button  onClick={function () {    setfirst(val + 10);  }}>Increment  </button>
      <button  onClick={function () {    setfirst(val - 10);  }}>Increment  </button>
    </>
  );
};

export default Counter;
