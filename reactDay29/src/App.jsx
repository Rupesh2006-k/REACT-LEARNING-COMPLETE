/** @format */

import React from "react";
import {Route , Routes , Link} from 'react-router'
import Home from "./components/Home";
import Show from "./components/Show";
import Service from "./components/Service";
const App = () => {
  return <div className="p-5">
      <nav className="flex justify-around w-full p-5 text-xl bg-zinc-300">
        <Link to={'/'}>Home</Link>
        <Link to={'/Show'}>Show</Link>
        <Link to={'/Service'}>Service</Link>
        </nav>  
      
      
      <Routes>
    <Route path="/" element={<Home/>} />
    <Route path="/Show" element={<Show/>} />
    <Route path="/Service" element={<Service/>} />

      </Routes>
  </div>;
};

export default App;
