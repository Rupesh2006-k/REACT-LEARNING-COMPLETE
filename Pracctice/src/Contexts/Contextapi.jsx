import { createContext } from "react";

export const DataContext = createContext();

const Contextapi = ({children}) => {
  let user = "rupesh";

  return (
    <DataContext.Provider value={user}>
      {children}
    </DataContext.Provider>
  );
};

export default Contextapi;
