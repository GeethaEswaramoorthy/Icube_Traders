import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Header.css'

const Header = () => {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="header">
      
      <h1 className="logo-name">Icube Traders</h1>

      {/* Hamburger Icon */}
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

      {/* Menu Links */}
      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <Link className="Menu" to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link className="Menu" to="/mission" onClick={() => setMenuOpen(false)}>Mission</Link>
        <Link className="Menu" to="/vision" onClick={() => setMenuOpen(false)}>Vision</Link>
        <Link className="Menu" to="/aboutUs" onClick={() => setMenuOpen(false)}>AboutUs</Link>
        <Link className="Menu" to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
      </div>

    </div>
  )
}

export default Header;
