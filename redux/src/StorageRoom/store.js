import { configureStore } from "@reduxjs/toolkit";
import roomReducer from "./roomSlice";

export const store = configureStore({
  reducer: {
    userName: roomReducer, // <- yahan slice ka reducer add karna zaruri hai
  },
});
