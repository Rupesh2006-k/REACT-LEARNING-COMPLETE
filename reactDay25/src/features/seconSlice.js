/** @format */

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: "Rupesh",
};

export const secondSlice = createSlice({
  name: "newSliceCreated",
  initialState,

  reducers: {
    change: (state, action) => {
      state.user = action.payload
    },
  },
});

export const { change } = secondSlice.actions;

export default secondSlice.reducer;
