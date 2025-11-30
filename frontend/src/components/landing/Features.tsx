import React from 'react';
import { motion } from 'framer-motion';
import './Features.css';

interface FeatureData {
  icon: string;
  title: string;
  desc: string;
}

const data: FeatureData[] = [
  { icon: '⚡', title: 'Edge Processing', desc: 'Low-latency inference near machines (placeholder).' },
  { icon: '🛡️', title: 'Safety Alerts', desc: 'Escalation tiers + realtime notifications (placeholder).' },
  { icon: '🔗', title: 'Sensor Fusion', desc: 'Combine multiple signals for robust detection (placeholder).' },
  { icon: '📈', title: 'Lifecycle Trends', desc: 'Historical health curve & maintenance planning (placeholder).' }
];

const Features: React.FC = () => (
  <section id="features" className="features-wrap">
    <h3 className="features-heading">Platform Advantages</h3>
    <div className="features-grid">
      {data.map((f,i) => (
        <motion.div
          key={i}
          className="feature-rail-card"
          initial={{ opacity:0, y: 24 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          transition={{ duration:0.5, ease:'easeOut', delay:i*0.08 }}
        >
          <div className="rail-badge"><span>{f.icon}</span></div>
          <div className="rail-content">
            <h4>{f.title}</h4>
            <p>{f.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Features;
