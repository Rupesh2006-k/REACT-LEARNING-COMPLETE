/** @format */

import React from "react";
import { useEffect } from "react";
import { useState } from "react";

const Useeffect = () => {

  const [val, setval] = useState(0)
  const [val2, setval2] = useState(0)
  function abc() {
    console.log("hello");
  }

  useEffect(function(){

    abc();
  },[val])
  return (
    <div>
      <h1>Total click : {val}</h1>
      <h1>Total click : {val2}</h1>
        <button onClick={()=>{setval(val + 1)}}>Click here + </button>
      <button onClick={()=>{setval2(val2 - 1)}}>Click here -  </button>
    </div>
  );
};

export default Useeffect;
