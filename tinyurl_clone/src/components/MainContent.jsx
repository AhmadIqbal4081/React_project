import React, { useState } from 'react'
import URLShortener from './URLShortener'
import './MainContent.css'

function MainContent() {
  return (
    <main className="main-content">
      <div className="content-container">
        <div className="left-section">
          <URLShortener />
        </div>
        <div className="right-section">
          <div className="hero-content">
            <h1 className="hero-title">The Original URL Shortener</h1>
            <p className="hero-subtitle">Create shorter URLs with TinyURL.</p>
            <p className="hero-description">
              Want more out of your link shortener? Track link analytics, use branded domains for fully custom links, and manage your links with our paid plans.
            </p>
            <div className="cta-buttons">
              <button className="view-plans-btn">View Plans</button>
              <button className="create-account-btn">Create Free Account</button>
            </div>
            <div className="features-list">
              <h3>TinyURL plans include:</h3>
              <div className="feature-item">
                <svg className="feature-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M3 10L8 15L17 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Detailed Link Analytics</span>
              </div>
              <div className="feature-item">
                <svg className="feature-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="2"/>
                  <path d="M8 12L12 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M12 12L8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <span>Fully Branded Domains</span>
              </div>
              <div className="feature-item">
                <svg className="feature-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2"/>
                </svg>
                <span>Bulk Short URLs</span>
              </div>
              <div className="feature-item">
                <svg className="feature-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M13 7H7C5.89543 7 5 7.89543 5 9V15C5 16.1046 5.89543 17 7 17H13C14.1046 17 15 16.1046 15 15V9C15 7.89543 14.1046 7 13 7Z" stroke="currentColor" strokeWidth="2"/>
                  <path d="M9 7V5C9 3.89543 9.89543 3 11 3H15C16.1046 3 17 3.89543 17 5V11C17 12.1046 16.1046 13 15 13H13" stroke="currentColor" strokeWidth="2"/>
                </svg>
                <span>Link Management Features</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default MainContent
