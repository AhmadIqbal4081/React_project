import React from 'react'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>TINYURL</h1>
        </div>
        <nav className="nav">
          <div className="nav-left">
            <button className="help-btn">?</button>
          </div>
          <div className="nav-right">
            <a href="#" className="nav-link">My URLs</a>
            <a href="#" className="nav-link">Plans</a>
            <a href="#" className="nav-link">Blog</a>
            <div className="features-dropdown">
              <a href="#" className="nav-link">Features</a>
              <svg className="dropdown-arrow" width="12" height="8" viewBox="0 0 12 8" fill="none">
                <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <button className="sign-up-btn">Sign Up</button>
            <button className="sign-in-btn">Sign In</button>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header
