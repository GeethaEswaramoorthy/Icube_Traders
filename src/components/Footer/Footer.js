import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-section">
          <h2 className="footer-logo">Icube Traders</h2>
          <span className="footer-text">
          We are provide good valuable products.
          </span>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li> <Link className="link" to="/">Home</Link></li>
            <li><Link className="link" to="/sarees">Mission</Link></li>
            <li><Link className="link" to="/kurtis">Vision</Link></li>
            <li><Link className="link" to="/contact">Contact</Link></li>
            <li> <Link className="link" to="/about">About Us</Link></li>
          </ul>
            
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>📍 Tamil Nadu, India</p>
          <p>📞 +91 1234567890</p>
          <p> Send email to us</p>
          <p>✉️ info@icubetraders.com</p>
      
        <p>🌐 www.icubetraders.com</p>

        </div>
 
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Icube Traders. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
