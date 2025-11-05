import { configureStore } from '@reduxjs/toolkit'
import counterReducer from '../features/counter/counterSlice'

 const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
},window.__REDUX_DEVTOOLS_EXTENSION__?.())

export default store