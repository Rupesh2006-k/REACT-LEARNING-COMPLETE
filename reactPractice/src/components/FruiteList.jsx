import React from "react";
import Fruit from "./Fruit";

const FruiteList = () => {
  let arr = ["Apple", "Orange", "Banana"];
  let obj = { name: "Laptop", price: "4000000", brand: "HP" };

  return (
    <div>
      <Fruit list={arr}  />
    </div>
  );
};

export default FruiteList;
