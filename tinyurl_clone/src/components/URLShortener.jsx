import React, { useState } from 'react'
import './URLShortener.css'

function URLShortener() {
  const [longUrl, setLongUrl] = useState('')
  const [customAlias, setCustomAlias] = useState('')
  const [domain, setDomain] = useState('tinyurl.com')

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle URL shortening logic here
    console.log('Shortening URL:', { longUrl, customAlias, domain })
  }

  return (
    <div className="url-shortener">
      <div className="shortener-header">
        <svg className="link-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M10 13C10.4295 13.5741 10.9774 14.0491 11.6066 14.3929C12.2357 14.7367 12.9315 14.9411 13.6467 14.9923C14.3618 15.0435 15.0796 14.9403 15.7513 14.6897C16.4231 14.4392 17.0331 14.047 17.54 13.54L20.54 10.54C21.4508 9.59695 21.9548 8.33394 21.9434 7.02296C21.932 5.71198 21.4061 4.45791 20.4791 3.53087C19.5521 2.60383 18.298 2.07799 16.987 2.0666C15.676 2.0552 14.413 2.55918 13.47 3.47L11.75 5.18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M14 11C13.5705 10.4259 13.0226 9.95086 12.3934 9.60712C11.7643 9.26339 11.0685 9.05895 10.3533 9.00775C9.63819 8.95655 8.92037 9.05972 8.24860 9.31026C7.57683 9.56080 6.96687 9.95301 6.46 10.46L3.46 13.46C2.54918 14.403 2.04520 15.6661 2.0566 16.9770C2.06799 18.288 2.59383 19.5421 3.52087 20.4691C4.44791 21.3962 5.70198 21.922 7.01296 21.9334C8.32394 21.9448 9.58695 21.4408 10.53 20.53L12.24 18.82" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <h2>Shorten a long URL</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="shortener-form">
        <div className="input-group">
          <input
            type="url"
            placeholder="Enter long link here"
            value={longUrl}
            onChange={(e) => setLongUrl(e.target.value)}
            className="url-input"
            required
          />
        </div>
        
        <div className="customize-section">
          <div className="customize-header">
            <svg className="customize-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M13.586 3.586C14.367 2.805 15.633 2.805 16.414 3.586C17.195 4.367 17.195 5.633 16.414 6.414L15.621 7.207L12.793 4.379L13.586 3.586Z" stroke="currentColor" strokeWidth="2"/>
              <path d="M11.379 5.793L3 14.172V17H5.828L14.207 8.621L11.379 5.793Z" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <span>Customize your link</span>
          </div>
          
          <div className="customize-inputs">
            <div className="domain-select">
              <select 
                value={domain} 
                onChange={(e) => setDomain(e.target.value)}
                className="domain-dropdown"
              >
                <option value="tinyurl.com">tinyurl.com</option>
                <option value="tinyurl.com">Add domain</option>
              </select>
              <svg className="dropdown-arrow" width="12" height="8" viewBox="0 0 12 8" fill="none">
                <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <input
              type="text"
              placeholder="Enter alias"
              value={customAlias}
              onChange={(e) => setCustomAlias(e.target.value)}
              className="alias-input"
            />
          </div>
        </div>
        
        <button type="submit" className="shorten-btn">
          Shorten URL
        </button>
      </form>
      
      <div className="terms-text">
        By clicking Shorten URL, I agree to the <a href="#" className="terms-link">Terms of Service</a>, <a href="#" className="terms-link">Privacy Policy</a> and <a href="#" className="terms-link">Use of Cookies</a>.
      </div>
    </div>
  )
}

export default URLShortener
