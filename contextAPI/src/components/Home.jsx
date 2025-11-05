/** @format */

import React from "react";
import { useContext } from "react";
import { Data } from "../context/Theme";

const Home = () => {
  let data = useContext(Data);
  console.log(data);

  return <div>Home = : {data}</div>;
};

export default Home;
