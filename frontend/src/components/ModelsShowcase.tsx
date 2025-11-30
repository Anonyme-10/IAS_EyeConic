import { motion } from 'framer-motion';
import './ModelsShowcase.css';

interface Model {
  name: string;
  description: string;
  metric: string;
}

const models: Model[] = [
  { name: 'Context-Aware Motor Temperature Monitoring', description: 'Intelligent temperature tracking that adapts to operational context and ambient conditions to detect true overheating events.', metric: '96% Accuracy' },
  { name: 'Overworked Conveyor Motor (Packaging Line)', description: 'Real-time analysis of motor load patterns and vibration signatures to identify stress conditions before mechanical failure.', metric: '94% Precision' },
  { name: 'Fall Detection near Decanter / Press', description: 'Computer vision-based safety system detecting personnel falls in hazardous zones with instant alert generation.', metric: '<2s Response' }
];

const ModelsShowcase = () => (
  <section id="models" className="models-section">
    <h3 className="models-heading">AI-Powered Analytics</h3>
    <p className="models-sub">Advanced machine learning models driving proactive maintenance decisions.</p>
    <div className="models-grid">
      {models.map((m,i) => (
        <motion.div key={i} className="model-panel" initial={{ opacity:0, y:40 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.6, delay:i*0.1 }}>
          <div className="model-accent" />
          <h4>{m.name}</h4>
            <p>{m.description}</p>
          <div className="metric">{m.metric}</div>
        </motion.div>
      ))}
    </div>
  </section>
);

export default ModelsShowcase;