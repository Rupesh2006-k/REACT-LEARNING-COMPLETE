/** @format */

import React, { useEffect, useState } from "react";
import axios from '../utils/Instance'
const Service = () => {
  const [first, setfirst] = useState("This is noramal data");
  const [second, setSecond] = useState("This is updated data");


  useEffect(() => {
    console.log("Componet is created");

    return () => {
      console.log("Componet is deleted");
    };
  }, [second]);

const [datas, setdatas] = useState([])

  let getproducts = async () => {
    try {
      // let api = "https://fakestoreapi.com/products";
      let res = await axios.get('/users');
      console.log(res.data); // just the array
      setdatas(res.data); // ✅ FIXED
    } catch (error) {
      console.log(error);
    }
  };



  useEffect(() => {
    getproducts()
  }, [])
  




  return (
    <div>
      <h1>Service</h1>
      <h1 className="mb-3 text-2xl font-bold text-gray-800">{first}</h1>
      <button
        onClick={() => setfirst("Normal data has been chnageed")}
        className="px-4 py-2 text-white bg-blue-500 rounded hover:bg-blue-600"
      >
        Change normal data
      </button>

      <h1 className="my-3 text-2xl font-bold text-gray-800">{second}</h1>
      <button
        onClick={() => setSecond("Updated data has been chnageed")}
        className="px-4 py-2 text-white bg-green-500 rounded hover:bg-green-600"
      >
        Change larg data
      </button>
    </div>
  );
};

export default Service;
