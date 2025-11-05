/** @format */

import React from "react";
import { useDispatch, useSelector } from "react-redux";
const FeatureCard = ({ title, description, icon }) => {

  return (
    <div className="p-8 transition-shadow duration-300 bg-white shadow-md rounded-xl hover:shadow-xl">
      <div className="mb-4 text-blue-500">{icon}</div>
      <h3 className="mb-2 text-xl font-bold text-gray-800">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

const Main = () => {
  let arr = useSelector((state) => state.createdSimple.Array);

  // Example SVG icon for demonstration.
  // For a real project, consider using a library like 'react-icons'.
  const placeholderIcon = (
    <svg
      className="w-12 h-12"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M13 10V3L4 14h7v7l9-11h-7z"
      ></path>
    </svg>
  );

  const features = [
    {
      title: "Responsive Design",
      description: "Our layouts work on any device, big or small.",
      icon: placeholderIcon,
    },
    {
      title: "Fast Performance",
      description: "Optimized for speed to provide the best user experience.",
      icon: placeholderIcon,
    },
    {
      title: "Easy to Customize",
      description: "Easily change the look and feel to match your brand.",
      icon: placeholderIcon,
    },
  ];

  return (
    <main className="py-16 bg-gray-100 lg:py-24">
      <div className="container px-6 mx-auto">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 md:text-4xl">
            Main Features
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Explore the core functionalities that make our application powerful
            and user-friendly.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
            />
          ))}
        </div>
        {arr.map((e, i) => (
          <p>{e}</p>
        ))}
      </div>
    </main>
  );
};

export default Main;
