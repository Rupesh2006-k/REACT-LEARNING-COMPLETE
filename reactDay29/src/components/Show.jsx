/** @format */

import React, { useEffect, useState } from "react";
// import axios from "axios";
import axios from '../utils/Instance'
const Show = () => {
  const [data, setdata] = useState([]);

  let getproducts = async () => {
    try {
      // let api = "https://fakestoreapi.com/products";
      let res = await axios.get('/products');
      console.log(res.data); // just the array
      setdata(res.data); // ✅ FIXED
    } catch (error) {
      console.log(error);
    }
  };



  useEffect(() => {
    getproducts()
  }, [])
  
  return (
    <div className="p-5">
      {/* <button className="px-3 py-2 bg-red-300 rounded" onClick={getproducts}>
        Click
      </button> */}
      <hr className="my-10" />

      <ul className="space-y-3">
        {data?.map((e, i) => (
          <li
            key={i}
            className="flex items-center justify-between p-4 transition duration-300 bg-white rounded-lg shadow-md hover:shadow-xl"
          >
            <span className="font-medium text-gray-800">{e.title}</span>
            <span className="text-sm font-bold text-green-600">${e.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Show;
