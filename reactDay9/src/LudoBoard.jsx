/** @format */

import React from "react";
import { useState } from "react";

const LudoBoard = () => {
  let [count, setCount] = useState({ blue: 0, red: 0, yellow: 0, green: 0 });

 let updateCount=(color)=>{
      setCount((prev)=>({
        ...prev,
        [color]:prev[color] + 1
      }))
 }

  return (
    <div>
      <div className="board">
        <p>Blue moves = {count.blue} </p>
        <button className="bg-red-500"  onClick={()=>updateCount("blue")}> +1 </button>
        <p>Yellow moves = {count.yellow} </p>
        <button className="bg-red-500"  onClick={()=>updateCount("yellow")}> +1 </button>
        <p>Green moves = {count.green} </p>
        <button className="bg-red-500"  onClick={()=>updateCount("green")}> +1 </button>
        <p>Red moves = {count.red} </p>
        <button className="bg-red-500"  onClick={()=>updateCount("red")}> +1 </button>
      </div>
    </div>
  );
};

export default LudoBoard;
