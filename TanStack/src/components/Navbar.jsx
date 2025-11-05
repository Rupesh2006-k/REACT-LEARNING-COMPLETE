/** @format */
import React from "react";
import { NavLink } from "react-router"; 

const Navbar = () => {
  return (
    <nav className="sticky top-0 left-0 flex items-center justify-between px-8 py-4 text-white shadow-md bg-slate-900">
      {/* Logo */}
      <div className="text-2xl font-bold tracking-wide">
        ⚡MySite
      </div>

      {/* Nav Links */}
      <div className="flex gap-6 text-lg">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `hover:text-sky-400 transition ${
              isActive ? "text-sky-400 border-b-2 border-sky-400 pb-1" : ""
            }`
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            `hover:text-sky-400 transition ${
              isActive ? "text-sky-400 border-b-2 border-sky-400 pb-1" : ""
            }`
          }
        >
          About
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            `hover:text-sky-400 transition ${
              isActive ? "text-sky-400 border-b-2 border-sky-400 pb-1" : ""
            }`
          }
        >
          Contact
        </NavLink>

        <NavLink
          to="/explore"
          className={({ isActive }) =>
            `hover:text-sky-400 transition ${
              isActive ? "text-sky-400 border-b-2 border-sky-400 pb-1" : ""
            }`
          }
        >
          Explore
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
