import React from 'react'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <span>Copyright © TinyURL LLC</span>
          <span>•</span>
          <a href="#" className="footer-link">Terms</a>
          <span>•</span>
          <a href="#" className="footer-link">Privacy Policy</a>
          <span>•</span>
          <a href="#" className="footer-link">Accessibility</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
