/** @format */

import React from "react";
import axios from "axios";
import { getProduct } from "../../store/reducres/ProductSlice";
export const ProductData = () => async (dispatch, getstate) => {
  // console.log(getstate());

  try {
    let res = await axios.get("https://fakestoreapi.com/products");
    // console.log(res);
    dispatch(getProduct(res.data));
  } catch (error) {
    console.log(error);
  }
};
