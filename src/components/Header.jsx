import React from "react";
import { NavLink } from "react-router-dom";
import { Globe } from "lucide-react";

const Header = () => {
  return (
    <header className="shadow-md bg-white">
      <nav className="max-w-screen-xl mx-auto px-4 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2">
          <div className="bg-blue-600 text-white p-2 rounded-full">
            <Globe size={22} />
          </div>
          <span className="text-2xl font-bold text-gray-800">
            WorldApp
          </span>
        </NavLink>

        {/* Navigation */}
        <ul className="flex items-center gap-8 font-medium text-gray-700">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-600 border-b-2 border-blue-600 pb-1"
                  : "hover:text-blue-600 transition"
              }
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-600 border-b-2 border-blue-600 pb-1"
                  : "hover:text-blue-600 transition"
              }
            >
              About
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-600 border-b-2 border-blue-600 pb-1"
                  : "hover:text-blue-600 transition"
              }
            >
              Contact
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/countries"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-600 border-b-2 border-blue-600 pb-1"
                  : "hover:text-blue-600 transition"
              }
            >
              Countries
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;