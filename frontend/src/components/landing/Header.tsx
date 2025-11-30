import React from 'react';
import { motion } from 'framer-motion';
import './Header.css';

interface HeaderProps {
  onToggleTheme: () => void;
  darkMode: boolean;
  onOpenAuth: () => void;
}

const Header: React.FC<HeaderProps> = ({ onToggleTheme, darkMode }) => {
  return (
    <motion.header
      className="ec-header"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="ec-header-inner">
        <div className="branding">
          <div className="logo-glow" />
          <h1 className="brand">EyeConic<span>AI</span></h1>
        </div>
        <nav className="main-nav">
          <a href="#hero">Home</a>
          <a href="#prototype">Prototype</a>
          <a href="#models">AI Models</a>
          <a href="#features">Features</a>
        </nav>
        <div className="actions">
          <button className="theme-toggle" onClick={onToggleTheme}>{darkMode ? '☀️' : '🌙'}</button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
