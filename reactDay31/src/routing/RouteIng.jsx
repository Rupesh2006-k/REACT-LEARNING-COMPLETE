import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "../components/Home";
import About from "../components/About";
import Product from "../components/Product";
import AddToCard from "../components/AddToCard";
import Chilld from "../components/Chilld";

const RoutIng = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/product" element={<Product />} >
      <Route path="child" element={<Chilld/>}/>
      </Route>

      <Route path="/addtocard/:id" element={<AddToCard />} />
    </Routes>
  );
};

export default RoutIng;
