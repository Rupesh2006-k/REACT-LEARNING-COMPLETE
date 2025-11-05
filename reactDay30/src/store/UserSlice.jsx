/** @format */

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: [
    "CodeNinjaRup",
    "StackSmashR",
    "ByteSizedBoss",
    "DevDynamite",
    "AsyncVibes",
    "TerminalTitan",
    "DebugDude",
    "PixelPilot",
    "SyntaxSlayer",
    "APIAddict",
    "caffeine.loader",
    "dreamin.in.react",
    "glitchbae",
    "not.a.bug",
  ],
};

export const UserSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    manuplate: (state, actions) => {
    state.user.splice(actions.payload , 1)
    
    },
  },
});
export const { manuplate } = UserSlice.actions;

export default UserSlice.reducer;
