import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: "",
}

export const nameUpdater = createSlice({
  name: 'userName',
  initialState,
  reducers: {
    rupesh:(state)=>{
        state.value = "Rupesh Kushwaha"
    },
    aswin:(state)=>{
        state.value = "Ashwin Dost"
    },
    updaterName:(state , actions)=>{
        state.value = actions.payload;
    }
  },
})

export const {rupesh ,aswin ,updaterName} = nameUpdater.actions

export default nameUpdater.reducer