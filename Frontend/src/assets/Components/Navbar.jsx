import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useAuth } from "../Context/AuthContext"; // Use the custom hook

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth(); // Use the custom hook to access auth context

  const handleLinkClick = () => {
    setIsOpen(false); // Close the mobile menu when a link is clicked
  };

  return (
    <nav className="bg-blue-700 text-white shadow-md fixed w-full z-50">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <h1 className="text-3xl font-bold">Helping Hands</h1>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Navigation Links */}
        <ul
          className={`md:flex md:gap-6 absolute md:static bg-blue-700 w-full md:w-auto top-16 left-0 md:flex-row flex-col items-center md:items-center space-y-4 md:space-y-0 transition-all duration-300 ${
            isOpen ? "block" : "hidden"
          }`}
        >
          <li>
            <NavLink
              to="/"
              className="hover:text-gray-300"
              onClick={handleLinkClick}
              activeClassName="text-gray-300"
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/campaigns"
              className="hover:text-gray-300"
              onClick={handleLinkClick}
              activeClassName="text-gray-300"
            >
              Campaigns
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/donation"
              className="hover:text-gray-300"
              onClick={handleLinkClick}
              activeClassName="text-gray-300"
            >
              Donate
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className="hover:text-gray-300"
              onClick={handleLinkClick}
              activeClassName="text-gray-300"
            >
              Contact
            </NavLink>
          </li>

          {/* If user is logged in, show Logout, else show Login */}
          {isAuthenticated ? (
            <li>
              <button
                onClick={logout}
                className="bg-white text-blue-700 px-4 py-2 rounded-md hover:bg-gray-200"
              >
                Logout
              </button>
            </li>
          ) : (
            <li>
              <NavLink
                to="/login"
                className="bg-white text-blue-700 px-4 py-2 rounded-md hover:bg-gray-200"
                onClick={handleLinkClick}
              >
                Login
              </NavLink>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
