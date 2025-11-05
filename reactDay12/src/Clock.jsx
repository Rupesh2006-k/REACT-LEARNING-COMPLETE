/** @format */

import React, { useEffect, useState } from "react";

const Clock = () => {
  const [time, settime] = useState(0);

    setInterval(() => {
      settime(new Date().toLocaleTimeString());
    } , 1000);

  return (
    <div className="m-[20px] bg-zinc-900 w-fit p-3 rounded text-xl text-white">
      <h1>{time}</h1>
    </div>
  );
};

export default Clock;
