/**
 * Navbar.js
 * Top navigation bar with RoadSeva branding, nav links, and dark mode toggle.
 */

import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ theme, onToggleTheme }) => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar" id="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
          <span className="nav-logo">🛣️</span>
          <div className="nav-brand-text">
            <span className="nav-title">RoadSeva</span>
            <span className="nav-subtitle">India</span>
          </div>
        </Link>

        <div className="nav-links">
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>Home</Link>
          <Link to="/map" className={`nav-link ${isActive('/map') ? 'active' : ''}`}>Map</Link>
          <Link to="/report" className={`nav-link ${isActive('/report') ? 'active' : ''}`}>Report</Link>
          <Link to="/admin" className={`nav-link ${isActive('/admin') ? 'active' : ''}`}>Admin</Link>
        </div>

        <button
          className="theme-toggle"
          onClick={onToggleTheme}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          id="theme-toggle"
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
