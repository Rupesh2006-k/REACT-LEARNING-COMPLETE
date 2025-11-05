/** @format */

import React from "react";
import { Link } from "react-router";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-6 text-xl text-white bg-gray-900 shadow-md">
      <h1 className="text-2xl font-bold">Logo</h1>

      <div className="flex space-x-20">
        <Link to="/" className="hover:text-cyan-400">
          Home
        </Link>
        <Link to="/about" className="hover:text-cyan-400">
          About
        </Link>
        <Link to="/product" className="hover:text-cyan-400">
          Product
        </Link>
        <Link to="/addtocard" className="hover:text-cyan-400">
          AddToCard
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
