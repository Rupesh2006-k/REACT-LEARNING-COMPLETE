/** @format */

import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
const initialState = {
  productValue: [],
};

export const ProductSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    getProduct:(state , action)=>{
        state.productValue = action.payload
    }
  },
});

export const { getProduct } = ProductSlice.actions;

export default ProductSlice.reducer;
