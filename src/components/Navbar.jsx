import { useState } from 'react'
import './Navbar.css'

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <div className="navbar-left">
          <div className="navbar-logo">stripe</div>

          <nav className="navbar-links">
            <a href="#" className="navbar-dropdown">Products <span className="arrow">▾</span></a>
            <a href="#" className="navbar-dropdown">Solutions <span className="arrow">▾</span></a>
            <a href="#" className="navbar-dropdown">Developers <span className="arrow">▾</span></a>
            <a href="#" className="navbar-dropdown">Resources <span className="arrow">▾</span></a>
            <a href="#">Pricing</a>
            <span className="navbar-divider">|</span>
            <a href="#" className="navbar-guide"><span className="navbar-guide-icon">✦</span> Guide me</a>
          </nav>
        </div>

        <div className="navbar-actions">
          <a href="#" className="navbar-signin">Sign in</a>
          <button className="navbar-cta">Contact sales <span className="arrow-right">›</span></button>
        </div>

        <button
          className="navbar-toggle"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {open && (
        <div className="navbar-mobile-menu">
          <a href="#" onClick={() => setOpen(false)}>Products</a>
          <a href="#" onClick={() => setOpen(false)}>Solutions</a>
          <a href="#" onClick={() => setOpen(false)}>Developers</a>
          <a href="#" onClick={() => setOpen(false)}>Resources</a>
          <a href="#" onClick={() => setOpen(false)}>Pricing</a>
          <a href="#" onClick={() => setOpen(false)}>Guide me</a>
          <a href="#" onClick={() => setOpen(false)}>Sign in</a>
          <button className="navbar-cta navbar-cta--mobile">
            Contact sales <span className="arrow-right">›</span>
          </button>
        </div>
      )}
    </header>
  )
}

export default Navbar