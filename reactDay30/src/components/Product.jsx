/** @format */

import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProduct } from "../store/reducres/ProductSlice";
import { ProductData } from "./data/ProductData";

const Product = () => {
  let dispatch = useDispatch();
  let val = useSelector((state) => state.product.productValue);

  useEffect(() => {
    dispatch(ProductData());
  }, []);

  return (
    <div>
      <ul className="p-6 mt-5 bg-white rounded-lg shadow-md w-fit">
        {val.map((e, i) => (
          <li
            key={i}
            className="py-2 text-center transition border-b border-gray-200 hover:bg-gray-50"
          >
            {e.title}
            <span className="text-2xl font-bold text-red-400">X</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Product;
