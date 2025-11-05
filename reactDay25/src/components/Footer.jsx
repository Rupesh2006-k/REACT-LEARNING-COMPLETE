/** @format */

import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { arrUpdater } from "../features/modeSlice";
const Footer = () => {
  let dis = useDispatch();

  let newval = useSelector((state) => state.createdSimple.newuser);

  useEffect(() => {
    dis(arrUpdater([100,101,102,105]))
  }, []);

  return (
    <footer className="px-4 py-12 text-gray-300 bg-gray-900 sm:px-6 lg:px-8">
      <div className="container grid grid-cols-1 gap-8 mx-auto text-center md:grid-cols-3 md:text-left">
        <h1>{newval}</h1>
        {/* About Section */}
        <div>
          <h3 className="mb-4 text-lg font-bold text-white">About Us</h3>
          <p className="text-sm">
            We are dedicated to providing the best services and products to our
            customers. Our team is passionate about technology and innovation.
          </p>
        </div>

        {/* Quick Links Section */}
        <div>
          <h3 className="mb-4 text-lg font-bold text-white">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a
                href="#"
                className="transition-colors duration-300 hover:text-white"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#"
                className="transition-colors duration-300 hover:text-white"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#"
                className="transition-colors duration-300 hover:text-white"
              >
                Contact
              </a>
            </li>
            <li>
              <a
                href="#"
                className="transition-colors duration-300 hover:text-white"
              >
                Blog
              </a>
            </li>
          </ul>
        </div>

        {/* Social Media Section */}
        <div>
          <h3 className="mb-4 text-lg font-bold text-white">Follow Us</h3>
          <div className="flex justify-center space-x-4 md:justify-start">
            {/* Replace with actual icons from a library like react-icons */}
            <a
              href="#"
              className="transition-colors duration-300 hover:text-white"
            >
              Facebook
            </a>
            <a
              href="#"
              className="transition-colors duration-300 hover:text-white"
            >
              Twitter
            </a>
            <a
              href="#"
              className="transition-colors duration-300 hover:text-white"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>

      {/* Copyright Notice */}
      <div className="pt-6 mt-8 text-center border-t border-gray-700">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Your Company Name. All Rights
          Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
