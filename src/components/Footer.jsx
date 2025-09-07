// src/components/Footer.js
import React from 'react';

import './css/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="shimmerglow-footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* About Column */}
          <div className="footer-column">
            <div className="footer-logo">
              <div className="logo-container">
                <svg
                  className="logo-svg"
                  preserveAspectRatio="none"
                  data-bbox="20 19.997 160 160.006"
                  viewBox="20 19.997 160 160.006"
                  height="40"
                  width="40"
                  xmlns="http://www.w3.org/2000/svg"
                  data-type="color"
                  role="presentation"
                  aria-hidden="true"
                >
                  <g>
                    <path d="M180 59.122h-39.123V19.997H180v39.125zm-32.232-6.891h25.342V26.887h-25.342v25.344z" fill="#d4c19c" data-color="1"></path>
                    <path d="M131.649 131.648H20V19.997h111.649v111.651zm-104.758-6.891h97.868v-97.87H26.891v97.87z" fill="#d4c19c" data-color="1"></path>
                    <path d="M180 179.999H68.351V68.347H180v111.652zm-104.759-6.891h97.868v-97.87H75.241v97.87z" fill="#d4c19c" data-color="1"></path>
                    <path d="M147.765 147.768H52.232V52.234h95.533v95.534zm-88.642-6.891h81.752V59.124H59.123v81.753z" fill="#d4c19c" data-color="1"></path>
                    <path d="M59.123 180.003H20v-39.125h39.123v39.125zm-32.232-6.89h25.342v-25.344H26.891v25.344z" fill="#d4c19c" data-color="1"></path>
                  </g>
                </svg>
                <span className="logo-text">ShimmerGlow Jewels</span>
              </div>
            </div>
            <p className="footer-about">
              Crafting exquisite imitation jewelry that reflects timeless beauty, contemporary style,
              and cultural richness. Every piece is thoughtfully designed to offer elegance without compromise.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="/" className="footer-link">Home</a></li>
              <li><a href="/shop" className="footer-link">Shop</a></li>
              <li><a href="/about" className="footer-link">About</a></li>
              <li><a href="/gallery" className="footer-link">Gallery</a></li>
              <li><a href="/contact" className="footer-link">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div
            className="footer-column"
            style={{
              color: '#d4c19c',
              fontFamily: 'serif',
              padding: '10px',
            }}
          >
            <h4
              className="footer-heading"
              style={{ marginBottom: '15px', fontSize: '1.2rem' }}
            >
              Contact Us
            </h4>
            <ul
              className="contact-infoF"
              style={{ listStyle: 'none', padding: 0, margin: 0 }}
            >
              <li
                className="contact-item"
                style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}
              >
                <span className="contact-icons" style={{ fontSize: '1.2rem', minWidth: '24px' }}>📧</span>
                <span className="contact-text" style={{ wordBreak: 'break-word' }}>
                  rajumodi761@gmail.com
                </span>
              </li>

              <li
                className="contact-item"
                style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}
              >
                <span className="contact-icons" style={{ fontSize: '1.2rem', minWidth: '24px' }}>📞</span>
                <span className="contact-text" style={{ wordBreak: 'break-word' }}>
                  +91 98252 89256
                </span>
              </li>

              <li
                className="contact-item"
                style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
              >
                <span className="contact-icons" style={{ fontSize: '1.2rem', minWidth: '24px' }}>📍</span>
                <span className="contact-text" style={{ wordBreak: 'break-word' }}>
                  Ahmedabad, India
                </span>
              </li>
            </ul>
          </div>



          {/* Connect Section - Updated with your code */}
          <div className="footer-column">
            <h4 className="footer-heading">Connect With Us</h4>
            <div className="social-links">
              <a href="#" className="social-link twitter" aria-label="Twitter">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98-3.56-.18-6.73-1.89-8.84-4.48-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                </svg>
              </a>
              <a href="#" className="social-link github" aria-label="GitHub">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </a>
              <a href="#" className="social-link linkedin" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a href="#" className="social-link instagram" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
            </div>

            {/* Newsletter - Updated with your code */}
            <div className="newsletter">
              <p className="newsletter-text">Get updates on new collections</p>
              <form className="newsletter-form">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="newsletter-input"
                  aria-label="Email for newsletter"
                />
                <button type="submit" className="newsletter-button">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="copyright">
            &copy; {currentYear} <span className="brand-name">ShimmerGlow Jewels</span>. All Rights Reserved
          </div>
          <div className="design-credit">
            Designed with ❤️ by <span className="designer">Raju Modi</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;