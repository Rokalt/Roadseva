/**
 * Footer.js
 * Rajasthan government-style footer with branding.
 */

import React from 'react';

const Footer = () => (
  <footer className="footer" id="footer">
    <div className="footer-border" />
    <div className="footer-container">
      <div className="footer-left">
        <span className="footer-logo">🛣️</span>
        <div>
          <h3 className="footer-title">RoadSeva Rajasthan</h3>
          <p className="footer-desc">A citizen-government initiative for better roads.</p>
        </div>
      </div>
      <div className="footer-center">
        <p className="footer-tagline">रोडसेवा — सड़कों की सेवा, जनता की सुरक्षा</p>
        <p className="footer-sub">Public Works Department, Government of Rajasthan</p>
      </div>
      <div className="footer-right">
        <p className="footer-copy">© 2025 RoadSeva Rajasthan</p>
        <p className="footer-copy">Built for public transparency</p>
      </div>
    </div>
  </footer>
);

export default Footer;
