/** @format */

import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Service from "./components/Service";
import Collage from "./components/Collage";
import Navbar from "./Navbar";
const Browser = () => {
  return (
    <div className="flex p-4 bg-red-500">
        <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/service" element={<Service />} />
        <Route path="/collage" element={<Collage />} />
        {/* <Route path="/*" element={<h2>404 Not Found</h2>} /> */}
        <Route path="/*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
};

export default Browser;
