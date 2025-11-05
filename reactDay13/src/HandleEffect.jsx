/** @format */

import React, { useEffect } from "react";

const HandleEffect = ({ count, data }) => {
  function handle() {
    console.log("Handle counter");
  }
  function handledaata() {
    console.log("Handle counter data");
  }
  useEffect(() => {
    handle();
  }, []);

  useEffect(() => {
      handledaata()
}, [data]);
  return (
    <div>
      <h2>Handle data count : {data}</h2>
      <h1>This the Handle count :{count}</h1>
    </div>
  );
};

export default HandleEffect;
