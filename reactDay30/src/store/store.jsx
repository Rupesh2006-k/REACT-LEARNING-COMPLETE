import { configureStore } from '@reduxjs/toolkit'
import userReducer from '../store/UserSlice'
import ProductSlice from '../store/reducres/ProductSlice'
export const store = configureStore({
  reducer: {
    users: userReducer,
    product:ProductSlice
  },
})