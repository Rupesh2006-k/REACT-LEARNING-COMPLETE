// Navleft.jsx
import React from "react";
import { Link } from "react-router-dom";

const Navleft = () => {
  return (
    <div className="flex items-center gap-[2vw]">
      <Link to="/">Home</Link>
      <Link to="/courses">Courses</Link>
      <Link to="/cohort">Cohort</Link>
      <Link to="/requestcall">Request Call</Link>
      <Link
        to="/signin"
        className="px-10 py-2.5 cursor-pointer rounded text-xl bg-[#27e0b3]"
      >
        Sign In
      </Link>
    </div>
  );
};

export default Navleft;
