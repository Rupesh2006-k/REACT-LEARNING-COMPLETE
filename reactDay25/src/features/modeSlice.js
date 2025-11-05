/** @format */

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: 0,
  newuser:"",
Array:[1,2,3,4,5,6,7,8,9]
};


export const modeSlice = createSlice({
  name: "createdSimple",
  initialState,
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    },
    updater:(state,action)=>{
        state.newuser = action.payload
    },
    arrUpdater:(state,action)=>{
        state.Array.push(action.payload)
  },}
});

// Action creators are generated for each case reducer function
export const { increment, decrement, incrementByAmount ,updater,arrUpdater} = modeSlice.actions;

export default modeSlice.reducer;
