/** @format */

import React from "react";
import Navbar from "./routing/Navbar";
import RoutIng from "./routing/RouteIng";
const App = () => {
  return (
    <div className="w-full h-screen bg-zinc-100">
      <Navbar />
      <RoutIng />
    </div>
  );
};

export default App;
