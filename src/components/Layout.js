

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function Layout({ children }) {
  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY === 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`header-fixed ${isAtTop ? 'header-at-top' : ''}`}>
        <div className="container header-content">
          <nav className="nav-links">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/about" className="nav-link">About Us</Link>
            <Link to="/contact" className="nav-link">Contact Us</Link>
            <Link to="/services" className="nav-link">Our Services</Link>
            <Link to="/careers" className="nav-link">Careers</Link>
          </nav>
        </div>
      </header>

      <main className="main-content">
        {children}
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            
            <div className="footer-column footer-column--left">
              <h3 className="footer-heading">Company</h3>
              <ul className="footer-links">
                <li><Link to="/about" className="footer-link">About Us</Link></li>
                <li><Link to="/services" className="footer-link">Services</Link></li>
                <li><Link to="/careers" className="footer-link">Careers</Link></li>
                <li><Link to="/contact" className="footer-link">Contact</Link></li>
              </ul>
            </div>

            
            <div className="footer-column">
              <h3 className="footer-heading">Products</h3>
              <ul className="footer-links">
                <li><a href="https://festivelabs.com" target="_blank" rel="noopener noreferrer" className="footer-link">FestiveLabs</a></li>
              </ul>
            </div>

           
            <div className="footer-column footer-column--right">
              <h3 className="footer-heading">Connect</h3>
              <ul className="footer-connect">
                <li className="footer-connect-item">
                  <span className="icon">✉️</span>
                  <a href="mailto:info@nobel10.com" className="footer-connect-link">info@nobel10.com</a>
                </li>
                <li className="footer-connect-item">
                  <span className="icon">📍</span>
                  <span className="footer-connect-text">Lahore, Pakistan</span>
                </li>
              </ul>
            </div>
          </div>

          
          <hr className="footer-divider" />

         
          <div className="footer-bottom">
            <div className="footer-brand">
              <div className="footer-logo">Nobel10</div>
              <p className="footer-copyright">© 2026 Nobel10 Technologies LLC. All rights reserved.</p>
            </div>
            <div className="footer-social">
              <a href="https://www.linkedin.com/company/nobelten" target="_blank" rel="noopener noreferrer" className="social-link">
                <img src="/images/linkedin-icon.png" alt="LinkedIn" className="social-icon" />
              </a>
              <a href="https://www.instagram.com/nobeltenlife" target="_blank" rel="noopener noreferrer" className="social-link">
                <img src="/images/instagram-icon.png" alt="Instagram" className="social-icon" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Layout;