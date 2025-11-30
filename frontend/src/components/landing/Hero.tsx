import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';
import AIMeshOrb from '../visualization/AIMeshOrb';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-gradient" />
      <div className="hero-orb">
        <AIMeshOrb size={520} />
      </div>
      <motion.div
        className="hero-inner"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      >
        <h2 className="hero-title">Predictive Maintenance<br /><span>Industrial Safety Intelligence</span></h2>
        <p className="hero-sub">
          EyeConic uses advanced AI to detect early machine anomalies, preventing costly downtime and protecting workers before hazards escalate.
        </p>
        <div className="hero-cta">
          <button className="cta-main">Explore Prototype</button>
          <button className="cta-sec">How It Works</button>
        </div>
        <div className="hero-stats">
          <div className="stat"><span>98%</span> anomaly detection precision (placeholder)</div>
          <div className="stat"><span>30%</span> average downtime reduction (placeholder)</div>
          <div className="stat"><span>24/7</span> continuous monitoring (placeholder)</div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
