// components/Footer.js - Updated version
import React from 'react';
import { Link } from 'react-scroll';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <Link to="hero" smooth={true} duration={500} className="logo">
              <span className="logo-icon">✨</span>
              <span className="logo-text">Prachi Rana</span>
            </Link>
            <p className="footer-description">
              Creating beautiful and functional digital experiences with passion and creativity.
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h4>Quick Links</h4>
              <ul>
                <li><Link to="hero" smooth={true} duration={500}>Home</Link></li>
                <li><Link to="about" smooth={true} duration={500}>About</Link></li>
                <li><Link to="projects" smooth={true} duration={500}>Projects</Link></li>
                <li><Link to="skills" smooth={true} duration={500}>Skills</Link></li>
                <li><Link to="contact" smooth={true} duration={500}>Contact</Link></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4>Services</h4>
              <ul>
                <li>UI/UX Design</li>
                <li>Web Development</li>
                <li>Responsive Design</li>
                <li>Prototyping</li>
                <li>Brand Identity</li>
              </ul>
            </div>
            <></>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} Prachi Rana Portfolio. All rights reserved.</p>
          <p>Designed with ❤️ by Prachi Rana</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;