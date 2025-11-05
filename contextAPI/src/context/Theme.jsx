/** @format */

import React from "react";
import { createContext } from "react";
export let Data = createContext();
const Theme = ({ children }) => {
  let val = 12;
  return (
    <div>
      <Data.Provider value={val}>{children}</Data.Provider>
    </div>
  );
};

export default Theme;
