import React from 'react';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 90; // Align with navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="footer-wrapper">
      <div className="footer-card">
        <div className="footer-main">
          {/* Brand & Socials Column */}
          <div className="footer-brand">
            <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className="footer-logo">
              <svg 
                className="footer-logo-svg" 
                viewBox="0 0 40 40" 
                width="32" 
                height="32" 
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Outer glowing border ring */}
                <circle cx="20" cy="20" r="18" fill="rgba(170, 59, 255, 0.08)" stroke="currentColor" strokeWidth="2.5" />
                
                {/* Center premium stylized logo */}
                <path 
                  d="M14 26C14 26 15.5 22 20 22C24.5 22 26 25 26 26" 
                  stroke="currentColor" 
                  strokeWidth="2.5" 
                  strokeLinecap="round" 
                />
                <path 
                  d="M14 14C14 14 15.5 18 20 18C24.5 18 26 14 26 14" 
                  stroke="currentColor" 
                  strokeWidth="2.5" 
                  strokeLinecap="round" 
                />
                <path 
                  d="M20 12C20 12 23 16.5 20 20C17 23.5 20 28 20 28" 
                  stroke="currentColor" 
                  strokeWidth="2.5" 
                  strokeLinecap="round" 
                />
              </svg>
              <span>Logoipsum.</span>
            </a>
            <p className="footer-description">
              Crafting digital experiences that inspire trust, elevate brands, and drive success.
            </p>
            <div className="footer-socials">
              {/* Custom SVG Facebook Icon */}
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              {/* Custom SVG X (formerly Twitter) Icon */}
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="X (Twitter)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              {/* Custom SVG Instagram Icon */}
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              {/* Custom SVG LinkedIn Icon */}
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Pages Links */}
          <div className="footer-links-col">
            <h3 className="footer-col-title">Pages</h3>
            <ul className="footer-links-list">
              <li>
                <a href="#home" onClick={(e) => handleNavClick(e, 'home')} className="footer-link">Home</a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleNavClick(e, 'about')} className="footer-link">About</a>
              </li>
              <li>
                <a href="#skills" onClick={(e) => handleNavClick(e, 'skills')} className="footer-link">Skills</a>
              </li>
              <li>
                <a href="#projects" onClick={(e) => handleNavClick(e, 'projects')} className="footer-link">Projects</a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleNavClick(e, 'contact')} className="footer-link">Contact</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal Links */}
          <div className="footer-links-col">
            <h3 className="footer-col-title">Legal</h3>
            <ul className="footer-links-list">
              <li>
                <a href="#terms" className="footer-link">Terms & Conditions</a>
              </li>
              <li>
                <a href="#privacy" className="footer-link">Privacy Policy</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-divider" />

        {/* Bottom copyright & attribution bar */}
        <div className="footer-bottom">
          <div className="footer-bottom-left">
            <span>Copyright © {currentYear} </span>
            {/* <a href="https://github.com" target="_blank" rel="noopener noreferrer">Designrocket</a> */}
            {/* <span> - Powered by </span>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">Lovable</a> */}
          </div>
          {/* <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer-bottom-right">
            <Heart size={14} className="heart-icon" />
            <span></span>
          </a> */}
        </div>
      </div>
    </footer>
  );
}
