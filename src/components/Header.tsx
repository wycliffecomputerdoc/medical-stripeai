
import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, ChevronDown, User } from "lucide-react";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "AI Analysis", path: "/analysis" },
    { name: "Book Appointment", path: "/booking" },
    { name: "Contact", path: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <NavLink to="/" className="flex items-center">
            <span className="text-2xl font-bold text-zebra-500">MediCure</span>
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `font-medium transition-colors hover:text-zebra-500 ${
                    isActive ? "text-zebra-500" : "text-gray-700"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* CTA Button and Sign In */}
          <div className="hidden md:flex items-center space-x-4">
            <NavLink to="/sign-in" className="flex items-center text-gray-700 hover:text-zebra-500 transition-colors">
              <User className="w-5 h-5 mr-1" />
              <span>Sign In</span>
            </NavLink>
            <NavLink to="/analysis" className="btn-primary">
              Try AI Analysis
            </NavLink>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-inset focus:ring-zebra-500"
            onClick={toggleMobileMenu}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="container mx-auto px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md font-medium ${
                    isActive
                      ? "bg-zebra-50 text-zebra-500"
                      : "text-gray-700 hover:bg-zebra-50 hover:text-zebra-500"
                  }`
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </NavLink>
            ))}
            <div className="border-t border-gray-100 pt-3 mt-3">
              <NavLink
                to="/sign-in"
                className="block px-3 py-2 rounded-md font-medium text-gray-700 hover:bg-zebra-50 hover:text-zebra-500"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign In
              </NavLink>
              <NavLink
                to="/sign-up"
                className="block px-3 py-2 rounded-md font-medium text-gray-700 hover:bg-zebra-50 hover:text-zebra-500"
                onClick={() => setMobileMenuOpen(false)}
              >
                Create Account
              </NavLink>
            </div>
            <div className="pt-2">
              <NavLink
                to="/analysis"
                className="block w-full text-center btn-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                Try AI Analysis
              </NavLink>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
