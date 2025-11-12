import React, { useState, useEffect, useRef } from "react";
import "./Navbar.css";
import logo from "../assets/LogoS.png";

const dropdownItems = {
  ABOUT: [
    "About us",
    "CMD's Corner",
    "Our Leadership",
    "History and Milestone",
    "Global Footprint",
    "Award and Recognition",
    "Parso ki Soch",
  ],
  PRODUCTS: ["Air Coolers", "Commercial", "Smart Coolers"],
  INVESTORS: [
    "Corporate",
    "Governance",
    "Corporate Presentation",
    "Financials",
    "Results",
  ],
  ESG: ["Policies", "Sustainability"],
  CONTACT: ["Support", "Locations"],
};

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navbarRef = useRef(null);

  // Toggle dropdown when clicking a menu
  const handleDropdownClick = (menu) => {
    setActiveDropdown((prev) => (prev === menu ? null : menu));
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navbarRef.current && !navbarRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  // Hide dropdown when mouse leaves the menu (desktop only)
  const handleMouseLeave = () => {
    if (window.innerWidth > 992) {
      setActiveDropdown(null);
    }
  };

  return (
    <nav className="navbar" ref={navbarRef}>
      <img src={logo} alt="Logo" className="logo" />

      {/* Hamburger for mobile */}
      <div
        className={`menu-toggle ${isMenuOpen ? "open" : ""}`}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <div className="bar"></div>
        <div className="bar"></div>
        <div className="bar"></div>
      </div>

      <ul className={`navbar-links ${isMenuOpen ? "show" : ""}`}>
        {Object.keys(dropdownItems).map((menu) => (
          <li
            key={menu}
            className={`dropdown ${activeDropdown === menu ? "active" : ""}`}
            onClick={() => handleDropdownClick(menu)}
            onMouseLeave={handleMouseLeave}
          >
            {menu}
            <ul
              className={`dropdown-menu ${
                activeDropdown === menu ? "show" : ""
              }`}
            >
              {dropdownItems[menu].map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <div className="navbar-right">
        <button className="eshop-btn">E-SHOP</button>
        <span className="globe">🌐</span>
        <span className="country">IN</span>
      </div>
    </nav>
  );
};

export default Navbar;
