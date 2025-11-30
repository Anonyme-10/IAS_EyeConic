import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Features.css';

interface FeatureData {
  icon: string;
  title: string;
  desc: string;
}

const data: FeatureData[] = [
  { icon: '⚡', title: 'Real-Time Monitoring', desc: 'Continuous tracking of critical equipment with instant anomaly detection and alerting.' },
  { icon: '🛡️', title: 'Worker Safety', desc: 'Computer vision-based fall detection in hazardous zones with immediate notifications.' },
  { icon: '🔥', title: 'Temperature Intelligence', desc: 'Context-aware thermal monitoring that distinguishes normal operation from dangerous overheating.' },
  { icon: '📊', title: '3D Visualization', desc: 'Interactive factory models with real-time health indicators and predictive insights.' }
];

const Features: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % data.length);
  };
  
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + data.length) % data.length);
  };
  
  return (
    <section id="features" className="features-wrap">
      <h3 className="features-heading">Why EyeConic?</h3>
      <div className="features-carousel">
        <button className="carousel-btn prev" onClick={prevSlide} aria-label="Previous feature">
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M15 18l-6-6 6-6"/>
          </svg>
        </button>
        
        <div className="carousel-track">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              className="feature-rail-card"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.3 }}
            >
              <div className="rail-badge"><span>{data[currentIndex].icon}</span></div>
              <div className="rail-content">
                <h4>{data[currentIndex].title}</h4>
                <p>{data[currentIndex].desc}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        
        <button className="carousel-btn next" onClick={nextSlide} aria-label="Next feature">
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </button>
      </div>
      
      <div className="carousel-dots">
        {data.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(i)}
            aria-label={`Go to feature ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Features;