import React from "react";
import Navleft from "./Navleft";

const Navbar = () => {
  return (
    <div className="h-[12vh] w-full flex justify-between items-center px-5 bg-zinc-300">
      <h1 className="text-xl font-medium">
        Sheryians <br /> Coding School
      </h1>

      {/* Left side navigation */}
      <Navleft />
    </div>
  );
};

export default Navbar;
