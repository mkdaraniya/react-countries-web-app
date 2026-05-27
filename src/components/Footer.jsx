import React from "react";
import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-10">
      <div className="max-w-screen-xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        
        {/* Logo / Title */}
        <h2 className="text-2xl font-bold mb-4 md:mb-0">
          My Website
        </h2>

        {/* Navigation Links */}
        <ul className="flex gap-6 text-sm font-medium">
          <li>
            <NavLink to="/" className="hover:text-gray-400 transition">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className="hover:text-gray-400 transition">
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className="hover:text-gray-400 transition">
              Contact
            </NavLink>
          </li>
          <li>
            <NavLink to="/countries" className="hover:text-gray-400 transition">
              Countries
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Bottom Text */}
      <div className="text-center text-gray-400 text-sm mt-4 border-t border-gray-700 pt-4">
        © 2026 My Website. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;