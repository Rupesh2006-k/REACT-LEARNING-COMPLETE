import React from "react";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center text-white bg-gray-900">
      <h1 className="font-extrabold text-red-500 text-9xl">404</h1>
      <p className="mt-4 text-2xl">Oops! Page Not Found 🚧</p>
      <p className="mt-2 mb-8 text-gray-400">
        The page you’re looking for doesn’t exist or has been moved.
      </p>
      <a
        href="/"
        className="px-6 py-3 transition-all duration-200 bg-red-500 rounded-lg hover:bg-red-600"
      >
        Go Home 🏠
      </a>
    </div>
  );
};

export default NotFound;
