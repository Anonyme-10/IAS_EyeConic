import React from 'react';
import './Footer.css';

const Footer: React.FC = () => (
  <footer className="ec-footer">
    <div className="foot-inner">
      <div className="foot-brand">EyeConic AI</div>
      <div className="foot-links">
        <a href="#hero">Home</a>
        <a href="#prototype">Prototype</a>
        <a href="#models">Models</a>
        <a href="#features">Features</a>
      </div>
      <div className="foot-copy">© 2025 EyeConic - Predictive Maintenance Intelligence</div>
    </div>
  </footer>
);

export default Footer;
