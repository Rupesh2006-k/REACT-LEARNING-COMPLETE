/** @format */

import React from "react";
import { Outlet, useNavigate } from "react-router";

const Product = () => {
  let navigate = useNavigate();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 bg-gray-100">
      <div className="max-w-3xl p-10 text-center bg-white shadow-xl rounded-2xl">
        <h1 className="mb-4 text-4xl font-bold text-gray-800">
          Our Products 🛍️
        </h1>
        <p className="mb-6 text-lg text-gray-600">
          Explore our exclusive range of products designed with quality,
          comfort, and style in mind. Each item is hand-picked to bring you the
          best experience possible.
        </p>

        <button 
        onClick={()=>navigate('/product/child')}
        className="px-6 py-2 text-white transition-all duration-300 bg-indigo-600 rounded-full hover:bg-indigo-700">
          View All Products
        </button>
      </div>
      <Outlet />
    </div>
  );
};

export default Product;
