import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (path) =>
    location.pathname === path ? 'active' : '';

  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">KLINCUTZ.</Link>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <nav className={`nav ${menuOpen ? 'open' : ''}`}>
          <Link
            to="/"
            className={`nav-btn ${isActive('/')}`}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/services"
            className={`nav-btn ${isActive('/services')}`}
            onClick={() => setMenuOpen(false)}
          >
            Services
          </Link>
          <Link
            to="/gallery"
            className={`nav-btn ${isActive('/gallery')}`}
            onClick={() => setMenuOpen(false)}
          >
            Gallery
          </Link>
          <Link
            to="/about"
            className={`nav-btn ${isActive('/about')}`}
            onClick={() => setMenuOpen(false)}
          >
            About
          </Link>
          <Link
            to="/booking"
            className={`nav-btn ${isActive('/booking')}`}
            onClick={() => setMenuOpen(false)}
          >
            Booking
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;