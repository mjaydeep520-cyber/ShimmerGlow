import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './css/Navbar.css';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const [cartCount] = useState(3); // Static count for demo

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <>
      <header className="shimmerglow-header">
        <div className="header-container">
          {/* Logo Section */}
          <div className="logo-section">
            <Link to="/" className="logo-link">
              <div className="logo-container">
                <svg
                  className="logo-svg"
                  preserveAspectRatio="none"
                  data-bbox="20 19.997 160 160.006"
                  viewBox="20 19.997 160 160.006"
                  height="50"
                  width="50"
                  xmlns="http://www.w3.org/2000/svg"
                  data-type="color"
                  role="presentation"
                  aria-hidden="true"
                >
                  <defs>
                    <style>{`#comp-logo svg [data-color="1"] {fill: #795F26;}`}</style>
                  </defs>
                  <g>
                    <path d="M180 59.122h-39.123V19.997H180v39.125zm-32.232-6.891h25.342V26.887h-25.342v25.344z" fill="#795F26" data-color="1"></path>
                    <path d="M131.649 131.648H20V19.997h111.649v111.651zm-104.758-6.891h97.868v-97.87H26.891v97.87z" fill="#795F26" data-color="1"></path>
                    <path d="M180 179.999H68.351V68.347H180v111.652zm-104.759-6.891h97.868v-97.87H75.241v97.87z" fill="#795F26" data-color="1"></path>
                    <path d="M147.765 147.768H52.232V52.234h95.533v95.534zm-88.642-6.891h81.752V59.124H59.123v81.753z" fill="#795F26" data-color="1"></path>
                    <path d="M59.123 180.003H20v-39.125h39.123v39.125zm-32.232-6.89h25.342v-25.344H26.891v25.344z" fill="#795F26" data-color="1"></path>
                  </g>
                </svg>
                <span className="logo-text">Shimmerglow Jewels</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <ul className="nav-menu">
              <li className="nav-item">
                <Link
                  to="/"
                  className={`nav-link ${isActive('/') ? 'active' : ''}`}
                >
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  to="/about"
                  className={`nav-link ${isActive('/about') ? 'active' : ''}`}
                >
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  to="/gallery"
                  className={`nav-link ${isActive('/gallery') ? 'active' : ''}`}
                >
                  Gallery
                </Link>
              </li>
                   <li className="nav-item">
                <Link
                  to="/shop"
                  className={`nav-link ${isActive('/shop') ? 'active' : ''}`}
                >
                  Shop
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  to="/contact"
                  className={`nav-link ${isActive('/contact') ? 'active' : ''}`}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          {/* Cart Section */}
          <div className="cart-section">
            <Link to="/cart" className="cart-link">
              <div className="cart-icon-container">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8.25 20.25C8.66421 20.25 9 19.9142 9 19.5C9 19.0858 8.66421 18.75 8.25 18.75C7.83579 18.75 7.5 19.0858 7.5 19.5C7.5 19.9142 7.83579 20.25 8.25 20.25Z" stroke="#161616" strokeWidth="1.5" />
                  <path d="M18.75 20.25C19.1642 20.25 19.5 19.9142 19.5 19.5C19.5 19.0858 19.1642 18.75 18.75 18.75C18.3358 18.75 18 19.0858 18 19.5C18 19.9142 18.3358 20.25 18.75 20.25Z" stroke="#161616" strokeWidth="1.5" />
                  <path d="M2.25 3.75H5.25L7.5 16.5H19.5" stroke="#161616" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M7.5 13.5H19.1925C19.2799 13.5 19.3633 13.4645 19.4235 13.4025C19.4838 13.3405 19.5156 13.2573 19.5112 13.1723L19.2 6.75H5.25" stroke="#161616" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                {cartCount > 0 && (
                  <span className="cart-badge">{cartCount}</span>
                )}
              </div>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`mobile-menu-btn ${isMobileMenuOpen ? 'open' : ''}`}
            onClick={toggleMobileMenu}
            aria-label="Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay" onClick={toggleMobileMenu}>
          <div className="mobile-menu" onClick={(e) => e.stopPropagation()}>
            <Link
              to="/"
              className={`mobile-nav-link ${isActive('/') ? 'active' : ''}`}
              onClick={toggleMobileMenu}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`mobile-nav-link ${isActive('/about') ? 'active' : ''}`}
              onClick={toggleMobileMenu}
            >
              About
            </Link>
            <Link
              to="/gallery"
              className={`mobile-nav-link ${isActive('/gallery') ? 'active' : ''}`}
              onClick={toggleMobileMenu}
            >
              Gallery
            </Link>
            <Link
              to="/contact"
              className={`mobile-nav-link ${isActive('/contact') ? 'active' : ''}`}
              onClick={toggleMobileMenu}
            >
              Contact
            </Link>
                  <Link
              to="/shop"
              className={`mobile-nav-link ${isActive('/shop') ? 'active' : ''}`}
              onClick={toggleMobileMenu}
            >
              Shop
            </Link>
            <Link
              to="/cart"
              className={`mobile-nav-link ${isActive('/cart') ? 'active' : ''}`}
              onClick={toggleMobileMenu}
            >
              Cart ({cartCount})
            </Link>
          </div>
        </div>
      )}
    </>
  );
}