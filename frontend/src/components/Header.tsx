import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './Header.css';

interface HeaderProps {
  showNav?: boolean;
}

const Header: React.FC<HeaderProps> = ({ showNav = true }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check if user is logged in by validating with backend
    const checkAuth = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/auth/me`, {
          credentials: 'include',
        });
        setIsLoggedIn(response.ok);
      } catch (error) {
        setIsLoggedIn(false);
      }
    };
    
    checkAuth();
  }, []);

  const handleAuthClick = () => {
    if (isLoggedIn) {
      window.location.href = '/dashboard';
    } else {
      window.location.href = '/auth/signin';
    }
  };

  const handleLogoClick = () => {
    window.location.href = '/';
  };

  return (
    <motion.header
      className="ec-header"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="ec-header-inner">
        <div className="branding" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
          <div className="logo-glow" />
          <img src="/src/assets/logo.png" alt="EyeConic Logo" className="brand-logo" />
          <h1 className="brand">Eye<span>Conic</span></h1>
        </div>
        {showNav && (
          <nav className="main-nav">
            <a href="#hero">Home</a>
            <a href="#features">Features</a>
            <a href="#models">AI Analytics</a>
            <a href="#prototype">Prototype</a>
            <a href="#use-cases">Use Cases</a>
          </nav>
        )}
        <div className="actions">
          <button className="btn primary" onClick={handleAuthClick}>
            {isLoggedIn ? 'Dashboard' : 'Sign In'}
          </button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;