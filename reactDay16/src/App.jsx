/** @format */

import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Components/Home";
import About from "./Components/About";
import Service from "./Components/Service";
import Cources from "./Components/Cources";
import Java from "./Components/Java";
import Dsa from "./Components/Dsa";
import Frontent from "./Components/Frontent";
import Webdev from "./Components/Webdev";

const App = () => {
  return (
    <div>
      {/* <Navbar /> */}
      <Routes>
<Route element={<Navbar/>}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
</Route>


        <Route path="/courses" element={<Cources />}>
        
          <Route path="java" element={<Java />} />
          <Route path="webdev" element={<Webdev />} />
          <Route path="frontend" element={<Frontent />} />
          <Route path="Dsa" element={<Dsa />} />
        </Route>
        {/* <Route path ="/*" element={<h1>Page not found</h1>}>404</Route> */}
        <Route path="/*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
};

export default App;
