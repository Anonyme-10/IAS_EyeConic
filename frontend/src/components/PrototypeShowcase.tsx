import React from 'react';
import { motion } from 'framer-motion';
import './PrototypeShowcase.css';
import ModelViewer from './ModelViewer';

const PrototypeShowcase: React.FC = () => {
  return (
    <section id="prototype" className="prototype-wrap">
      <motion.div
        className="prototype-inner"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h3 className="sec-heading">Industry-Wide Machine Monitoring</h3>
        <p className="sec-sub">Monitor all machines across your entire facility with real-time 3D visualization, ensuring comprehensive safety and predictive maintenance for your industrial operations.</p>
        
        <div className="three-placeholder">
          <ModelViewer />
        </div>
        
        <div className="sensor-grid">
          {[
            { name: 'Vibration', status: 'Stable', value: '0.83g', trend: '+0.02' },
            { name: 'Temperature', status: 'Rising', value: '73°C', trend: '+3.1' },
            { name: 'Acoustic', status: 'Stable', value: '41dB', trend: '+0.4' },
            { name: 'Pressure', status: 'Normal', value: '5.2bar', trend: '+0.1' }
          ].map((s, i) => (
            <motion.div key={i} className="sensor-card" whileHover={{ y: -6 }}>
              <h4>{s.name}</h4>
              <div className="val">{s.value}</div>
              <div className={`status ${s.status.toLowerCase()}`}>{s.status}</div>
              <div className="trend">Δ {s.trend}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default PrototypeShowcase;