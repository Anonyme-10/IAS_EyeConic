import machineMonitoringService from '../services/machineMonitoringService.js';

/**
 * Receive prediction from Raspberry Pi
 */
const receivePrediction = (req, res) => {
  try {
    const predictionData = req.body;
    
    // Validate required fields
    if (!predictionData.machineName || !predictionData.issue || !predictionData.severity) {
      return res.status(400).json({ 
        error: 'Missing required fields: machineName, issue, severity' 
      });
    }
    
    machineMonitoringService.receivePrediction(predictionData);
    
    res.status(200).json({
      success: true,
      message: 'Prediction received and emitted to clients',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get monitoring service status
 */
const getStatus = (req, res) => {
  try {
    const connectionCount = machineMonitoringService.getConnectionCount();
    const useMockMode = machineMonitoringService.useMockMode;
    
    res.json({
      active: true,
      mode: useMockMode ? 'mock' : 'ai',
      connectedClients: connectionCount,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get current mode
 */
const getMode = (req, res) => {
  try {
    const useMockMode = machineMonitoringService.useMockMode;
    
    res.json({
      mode: useMockMode ? 'mock' : 'ai',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Set mode (mock or AI)
 */
const setMode = (req, res) => {
  try {
    const { mode } = req.body;
    
    if (!mode || !['mock', 'ai'].includes(mode)) {
      return res.status(400).json({ 
        error: 'Invalid mode. Must be "mock" or "ai"' 
      });
    }
    
    const useMock = mode === 'mock';
    machineMonitoringService.setMode(useMock);
    
    res.json({
      success: true,
      mode,
      message: `Switched to ${mode} mode`,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export default {
  receivePrediction,
  getStatus,
  getMode,
  setMode
};
