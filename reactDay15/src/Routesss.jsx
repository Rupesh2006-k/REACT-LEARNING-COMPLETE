/** @format */

import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

const Routesss = () => {
  return <BrowserRouter>
  <Link to= '/'>Home</Link>
  <Link to= '/contact'>Contact</Link>
  <Link to= '/servic'>service</Link>
  <Link to= '/blog'>Blog</Link>
  <Routes>
 <Route path= '/' element = {<h1>Lorem, ipsum.asd</h1>}/>
 <Route path= '/contact' element = {<h1>Lorem,asd ipsum.</h1>}/>
 <Route path= '/servic' element = {<h1>Lorem, asdfipsum.</h1>}/>
 <Route path= '/blog' element = {<h1>Lorem, asdfasdfipsum.</h1>}/>

  </Routes>
  
  </BrowserRouter>;
};

export default Routesss;
