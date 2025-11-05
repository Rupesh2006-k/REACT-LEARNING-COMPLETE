/** @format */

import React, { createContext, useState } from "react";

export let newContext = createContext();
export let DataContex = createContext();


const UserContext = ({ children }) => {

let newdata = {
  name:"Ashwin Done",
  age:200,
  city:"Bhopal"
}

  let namee = "rupesh";
  let arr = [1, 2, 3];
  let hera = "heralala";
  const [first, setfirst] = useState("");
  return (
    <div>
      <newContext.Provider value={newdata}>
        <DataContex.Provider value={{ namee, arr, hera, first, setfirst }}>
          {children}
        </DataContex.Provider>
      </newContext.Provider>
    </div>
  );
};

export default UserContext;
