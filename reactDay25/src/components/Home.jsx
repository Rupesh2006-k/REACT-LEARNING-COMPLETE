/** @format */

import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { change } from "../features/seconSlice";
import { updater } from "../features/modeSlice";
const Home = () => {
  let val = useSelector((state) => state.newSliceCreated.user);
  let valname = useSelector((state) => state.createdSimple.newuser);
  let dispatch = useDispatch();

  let get = "Harsh vandna asdasdfasd sharma";
  console.log(valname);

  useEffect(() => {
    dispatch(updater(get));
  }, []);

  return (
    // Main container for the Home section
    <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center bg-gray-50">
      {/* Hero Content */}
      <div className="max-w-4xl">
        <button onClick={() => dispatch(change("Ashwin"))}>New user </button>
        <button onClick={() => dispatch(updater(get))}>updater </button>
        <h1 className="mb-4 text-4xl font-bold text-gray-800 md:text-6xl">
          Welcome to Our Website
        </h1>
        <p className="mb-8 text-lg text-gray-600 md:text-xl">
          Discover amazing products and services tailored just for you. We are
          committed to excellence and customer satisfaction.
        </p>
        <a
          href="#"
          className="px-8 py-3 font-semibold text-white transition-transform duration-300 transform bg-blue-600 rounded-lg shadow-lg hover:bg-blue-700 hover:scale-105"
        >
          Get Started {val}
        </a>
      </div>
    </div>
  );
};

export default Home;
