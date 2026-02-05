// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiMenu, FiX, FiSun, FiMoon } from "react-icons/fi";
import Logo from "../assets/logo.png"; // Make sure your logo is in public/assets/

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const links = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Pricing", path: "/pricing" },
    { name: "CEO Profile", path: "/ceo-profile" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white dark:bg-gray-800 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src={Logo} alt="OBATECH ARK" className="h-10" />
          <span className="font-bold text-xl text-gray-900 dark:text-gray-100">
            OBATECH ARK
          </span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 items-center">
          {links.map((link) => (
            <li key={link.name}>
              <Link
                to={link.path}
                className={`hover:text-purple-600 transition-colors ${
                  pathname === link.path ? "font-bold text-purple-600" : ""
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
          <button onClick={toggleTheme} className="ml-4">
            {theme === "dark" ? <FiSun size={20} /> : <FiMoon size={20} />}
          </button>
        </ul>

        {/* Mobile Hamburger */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="md:hidden bg-white dark:bg-gray-800 flex flex-col gap-4 px-6 pb-4 transition-all">
          {links.map((link) => (
            <li key={link.name}>
              <Link
                to={link.path}
                onClick={() => setOpen(false)}
                className={`block py-2 hover:text-purple-600 ${
                  pathname === link.path ? "font-bold text-purple-600" : ""
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
          <button onClick={toggleTheme} className="py-2">
            {theme === "dark" ? <FiSun size={20} /> : <FiMoon size={20} />}
          </button>
        </ul>
      )}
    </nav>
  );
}
