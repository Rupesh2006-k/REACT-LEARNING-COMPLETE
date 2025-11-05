import React from "react";

const About = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gradient-to-br from-blue-100 via-white to-blue-200">
      <div className="max-w-2xl p-8 text-center bg-white shadow-lg rounded-2xl">
        <h1 className="mb-4 text-4xl font-bold text-gray-800">About Us</h1>
        <p className="mb-6 text-lg text-gray-600">
          Welcome to our store! 🎒  
          We provide high-quality products for your daily adventures — from
          stylish clothing to durable accessories.  
          Our mission? To make everyday life a little more awesome.
        </p>

        <button className="px-6 py-2 text-white transition-all duration-300 bg-blue-600 rounded-full hover:bg-blue-700">
          Learn More
        </button>
      </div>
    </div>
  );
};

export default About;
