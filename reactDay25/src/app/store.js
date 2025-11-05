import { configureStore } from '@reduxjs/toolkit'
import modeSliceReducer from '../features/modeSlice'
import seconSlice from '../features/seconSlice'
export const store = configureStore({
  reducer: {
    createdSimple:modeSliceReducer,
   newSliceCreated:seconSlice
  },
})