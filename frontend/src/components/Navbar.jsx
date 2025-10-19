// src/components/Navbar.jsx
import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom"; // import Link

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="flex justify-between items-center px-8 py-4 shadow-md bg-white sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-healthGreen">HealthMate</h1>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-6 text-gray-700">
        <li className="hover:text-healthGreen cursor-pointer"><Link to="/">Home</Link></li>
        <li className="hover:text-healthGreen cursor-pointer"><Link to="/features">Features</Link></li>
        <li className="hover:text-healthGreen cursor-pointer"><Link to="/about">About</Link></li>
        <li className="hover:text-healthGreen cursor-pointer"><Link to="/contact">Contact</Link></li>
      </ul>

      {/* Desktop Buttons */}
      <div className="hidden md:flex gap-4">
        <Link
          to="/login"
          className="border border-healthGreen text-healthGreen px-4 py-2 rounded-lg hover:bg-healthGreen hover:text-white transition"
        >
          Login
        </Link>
        <Link
          to="/register"
          className="bg-healthGreen text-white px-4 py-2 rounded-lg hover:bg-healthBlue transition"
        >
          Register
        </Link>
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden">
        <button onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col items-center py-4 md:hidden">
          <ul className="flex flex-col gap-4 text-gray-700">
            <li className="hover:text-healthGreen cursor-pointer"><Link to="/">Home</Link></li>
            <li className="hover:text-healthGreen cursor-pointer"><Link to="/features">Features</Link></li>
            <li className="hover:text-healthGreen cursor-pointer"><Link to="/about">About</Link></li>
            <li className="hover:text-healthGreen cursor-pointer"><Link to="/contact">Contact</Link></li>
          </ul>
          <div className="flex gap-4 mt-4">
            <Link
              to="/login"
              className="border border-healthGreen text-healthGreen px-4 py-2 rounded-lg hover:bg-healthGreen hover:text-white transition"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-healthGreen text-white px-4 py-2 rounded-lg hover:bg-healthBlue transition"
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
