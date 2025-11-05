/** @format */

import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div>
      <nav className="flex gap-6 p-4 bg-red-500 text-white font-semibold">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/service">Service</Link>
        <Link to="/collage">Collage</Link>
      </nav>
    </div>
  );
};

export default Navbar;
