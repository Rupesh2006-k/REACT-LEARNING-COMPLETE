/** @format */

import React, { useEffect, useState } from "react";
import Cards from "./Cards";
import axios from "axios";
const Home = () => {
  const [product, setProduct] = useState([]);

  console.log(product);

  let fetchProduct = async () => {
    try {
      let res = await axios.get("https://fakestoreapi.com/products");
      if (res) {
        setProduct(res.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  return (
    <div className="flex flex-wrap w-full gap-5 p-5 bg-blue-100">
      {product.map((elem) => (
        <Cards key={elem.id} elem={elem} />
      ))}
    </div>
  );
};

export default Home;
