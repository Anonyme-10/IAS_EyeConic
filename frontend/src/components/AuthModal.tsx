import React from 'react';
import { motion } from 'framer-motion';
import './AuthModal.css';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ open, onClose }) => {
  if (!open) return null;
  return (
    <div className="auth-overlay" onClick={onClose}>
      <motion.div
        className="auth-modal"
        onClick={e => e.stopPropagation()}
        initial={{ scale:0.7, opacity:0 }}
        animate={{ scale:1, opacity:1 }}
        exit={{ scale:0.6, opacity:0 }}
      >
        <h3>Access EyeConic</h3>
        {/* ============================================
            AUTH PLACEHOLDER FOR REAL IMPLEMENTATION
            Replace forms below with actual auth logic:
            - Integrate Firebase / Auth0 / custom backend
            - Validate inputs & handle tokens
        ============================================ */}
        <div className="tabs">
          <button className="tab active">Login</button>
          <button className="tab">Sign Up</button>
        </div>
        <form className="auth-form">
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />
          <button type="submit" className="auth-submit">Continue</button>
        </form>
        <p className="hint">(Placeholder) Implement secure authentication later.</p>
        <button className="close" onClick={onClose}>×</button>
      </motion.div>
    </div>
  );
};

export default AuthModal;