import React, { useState, useEffect } from 'react';
import { Scale, Menu, X, Moon, Sun } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ toggleTheme, isDark }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled glass' : ''}`}>
      <div className="container navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          <div className="logo-icon">
            <Scale size={24} color="white" />
          </div>
          <span className="logo-text">Unbiased AI Decision</span>
        </div>

        {/* Desktop Links */}
        <div className="navbar-links desktop-only">
          <a href="#features">Features</a>
          <a href="#dashboard">Dashboard</a>
          <a href="#use-cases">Use Cases</a>
          <a href="#pricing">Pricing</a>
          <a href="#about">About</a>
        </div>

        {/* Actions */}
        <div className="navbar-actions desktop-only">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle dark mode">
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button className="btn btn-ghost">Sign In</button>
          <button className="btn btn-primary">Try Free</button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="mobile-toggle mobile-only">
          <button className="theme-toggle" onClick={toggleTheme}>
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Content */}
      {mobileMenuOpen && (
        <div className="mobile-menu glass">
          <a href="#features" onClick={() => setMobileMenuOpen(false)}>Features</a>
          <a href="#dashboard" onClick={() => setMobileMenuOpen(false)}>Dashboard</a>
          <a href="#use-cases" onClick={() => setMobileMenuOpen(false)}>Use Cases</a>
          <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
          <hr className="mobile-divider" />
          <button className="btn btn-ghost">Sign In</button>
          <button className="btn btn-primary">Try Free</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
