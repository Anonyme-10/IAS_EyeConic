import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';
import AIMeshOrb from './AIMeshOrb';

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
          EyeConic uses advanced AI and digital twins to detect early machine anomalies, preventing costly downtime and protecting workers before hazards escalate.
        </p>
        <div className="hero-cta">
          <a href="#prototype" className="cta-main">Explore Platform</a>
          <a href="#features" className="cta-sec">Learn More</a>
        </div>
        <div className="hero-stats">
          <div className="stat"><span>98%</span> Detection Accuracy</div>
          <div className="stat"><span>30%</span> Downtime Reduction</div>
          <div className="stat"><span>24/7</span> Real-Time Monitoring</div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;