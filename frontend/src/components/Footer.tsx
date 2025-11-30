import React from 'react';
import './Footer.css';

const Footer: React.FC = () => (
  <footer className="ec-footer">
    <div className="foot-inner">
      <div className="foot-brand">
        <h2 className="brand">Eye<span>Conic</span></h2>
      </div>
      <div className="foot-tagline">Predictive Maintenance • Industrial Safety • AI-Powered</div>
      <div className="foot-links">
        <a href="/">Home</a>
        <a href="/#features">Features</a>
        <a href="/#models">AI Analytics</a>
        <a href="/#prototype">Prototype</a>
        <a href="/#use-cases">Use Cases</a>
      </div>
      <div className="foot-copy">© 2025 EyeConic. Built in Tunisia 🇹🇳</div>
    </div>
  </footer>
);

export default Footer;