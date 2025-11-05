/** @format */

import React from "react";
import Header from "./components/Header";
import { Route, Routes } from "react-router-dom";
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Product from './Pages/Product'
import Services from './Pages/Services'
import NotFound from "./Pages/NotFound";
import Men from "./Pages/Men";
import Women from "./Pages/Women";
import CourcesDetails from "./Pages/CourcesDetails";
import Nav from "./Pages/Nav";
const App = () => {
  return (
    <div>
      <Header/>
      <Nav/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/contact" element={<Contact/>}/>
        
        <Route path="/product" element={<Product/>}>
         <Route path="men" element={<Men/>}/>
         <Route path="women" element={<Women/>}/>
        </Route>

        <Route path="/services" element={<Services/>}/>
        <Route path="/services/:id" element={<CourcesDetails/>}/>

        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </div>
  );
};

export default App;
