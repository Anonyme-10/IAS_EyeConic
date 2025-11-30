import React, { useState, useEffect, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import type { MachineFailureEvent } from '../services/websocketService';
import './AlertPanel.css';

interface AlertPanelProps {
  event: MachineFailureEvent | null;
  onClose: () => void;
}

// Small 3D model viewer for the machine
function MachinePreview({ modelUrl }: { modelUrl: string }) {
  try {
    const gltf = useGLTF(modelUrl);
    return <primitive object={(gltf as any).scene} scale={1.5} />;
  } catch (error) {
    console.error('Error loading model:', error);
    return null;
  }
}

const AlertPanel: React.FC<AlertPanelProps> = ({ event, onClose }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (event) {
      setShow(true);
    }
  }, [event]);

  const getSeverityClass = (severity: string) => {
    return `severity-${severity.toLowerCase()}`;
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString();
  };

  const handleClose = () => {
    setShow(false);
    setTimeout(onClose, 300); // Wait for animation
  };

  if (!event) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="alert-panel"
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        >
            {/* Header */}
            <div className="alert-panel-header">
              <div className="alert-icon">
                <span className={`alert-pulse ${getSeverityClass(event.severity)}`}>⚠</span>
              </div>
              <h3>Machine Failure Alert</h3>
              <button className="close-btn" onClick={handleClose}>✕</button>
            </div>

            {/* Info Section */}
            <div className="alert-panel-info">
              <div className="info-row">
                <span className="label">Machine:</span>
                <span className="value">{event.machineName}</span>
              </div>
              <div className="info-row">
                <span className="label">Issue:</span>
                <span className="value">{event.issue}</span>
              </div>
              <div className="info-row">
                <span className="label">Severity:</span>
                <span className={`value badge ${getSeverityClass(event.severity)}`}>
                  {event.severity.toUpperCase()}
                </span>
              </div>
              <div className="info-row">
                <span className="label">Time:</span>
                <span className="value">{formatTimestamp(event.timestamp)}</span>
              </div>
              {event.confidence && (
                <div className="info-row">
                  <span className="label">Confidence:</span>
                  <span className="value">{(event.confidence * 100).toFixed(1)}%</span>
                </div>
              )}
            </div>

            {/* 3D Model Preview */}
            <div className="alert-panel-model">
              <h4>Machine Model</h4>
              <div className="model-viewer-small">
                <Canvas camera={{ position: [0, 1, 3], fov: 45 }}>
                  <ambientLight intensity={0.8} />
                  <directionalLight position={[5, 5, 5]} intensity={1} />
                  <Suspense fallback={null}>
                    {event.machineModelUrl && <MachinePreview modelUrl={event.machineModelUrl} />}
                  </Suspense>
                  <OrbitControls 
                    enablePan={false}
                    enableZoom={true}
                    minDistance={1}
                    maxDistance={5}
                  />
                </Canvas>
              </div>
            </div>

            {/* Actions */}
            <div className="alert-panel-actions">
              <button className="btn-primary" onClick={handleClose}>
                Acknowledge
              </button>
              <button className="btn-secondary" onClick={handleClose}>
                View Details
              </button>
            </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AlertPanel;
