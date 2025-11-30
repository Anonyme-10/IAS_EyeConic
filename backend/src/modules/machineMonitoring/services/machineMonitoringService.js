import { generateMockFailureEvent } from '../utils/mockDataGenerator.js';
import { config } from '../../../config/config.js';
import aiPredictionService from './aiPredictionService.js';

/**
 * Machine Monitoring Service
 * Handles emission of machine failure prediction events
 * 
 * Supports two modes:
 * 1. MOCK MODE (default) - Emits events at intervals for testing
 * 2. AI MODE - Emits events only when AI detects anomalies
 */
class MachineMonitoringService {
  constructor() {
    this.io = null;
    this.intervalId = null;
    this.useMockMode = config.useMockMode; // Read from config
  }

  /**
   * Initialize the service with Socket.IO instance
   */
  async initialize(io) {
    this.io = io;
    console.log('✓ Machine Monitoring Service initialized');
    
    // Initialize AI service (placeholder until AI team implements)
    await aiPredictionService.initialize();
    
    // Register callback for AI predictions
    aiPredictionService.onPrediction((predictionData) => {
      this.emitAIPrediction(predictionData);
    });
  }

  /**
   * Start emitting machine update events
   */
  startEmitting() {
    if (!this.io) {
      throw new Error('Socket.IO not initialized. Call initialize() first.');
    }

    if (this.useMockMode) {
      console.log('⚠ Running in MOCK MODE');
      console.log(`✓ Will emit ONE test event after 10 seconds`);

      // Emit ONE event after 10 seconds
      setTimeout(() => {
        this.emitMachineUpdate();
        console.log('✓ Test event emitted. No more events will be sent.');
      }, 10000);
    } else {
      console.log('✓ Running in AI MODE');
      console.log('  Events will only emit when AI detects anomalies');
      aiPredictionService.startPrediction();
    }
  }

  /**
   * Emit a single machine failure event (MOCK MODE)
   */
  emitMachineUpdate() {
    const failureEvent = generateMockFailureEvent();
    
    // Emit to all connected clients
    this.io.emit('machineUpdate', failureEvent);
    
    console.log(`[${new Date().toISOString()}] Emitted machineUpdate:`, {
      machine: failureEvent.machineName,
      severity: failureEvent.severity,
      issue: failureEvent.issue
    });
  }

  /**
   * Emit AI prediction (AI MODE)
   * Called by AI service when anomaly detected
   */
  emitAIPrediction(predictionData) {
    // Transform AI prediction data to match event structure
    const failureEvent = {
      machineName: predictionData.machineName,
      issue: predictionData.issue,
      severity: predictionData.severity,
      timestamp: new Date().toISOString(),
      zoomTarget: predictionData.zoomTarget || { x: 0, y: 0, z: 0 },
      machineModelUrl: predictionData.machineModelUrl || '/models/machine.glb',
      confidence: predictionData.confidence || null,
      sensorData: predictionData.sensorData || null
    };

    // Emit to all connected clients
    this.io.emit('machineUpdate', failureEvent);
    
    console.log(`[${new Date().toISOString()}] AI Prediction Emitted:`, {
      machine: failureEvent.machineName,
      severity: failureEvent.severity,
      confidence: failureEvent.confidence,
      issue: failureEvent.issue
    });
  }

  /**
   * Stop emitting events
   */
  stopEmitting() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
      console.log('✓ Machine event emission stopped');
    }
    
    if (aiPredictionService.isRunning()) {
      aiPredictionService.stop();
    }
  }

  /**
   * Receive prediction from Raspberry Pi and emit to frontend
   * @param {Object} predictionData - Prediction from Raspberry Pi
   */
  receivePrediction(predictionData) {
    // Transform prediction to match event structure
    const failureEvent = {
      machineName: predictionData.machineName,
      issue: predictionData.issue,
      severity: predictionData.severity,
      timestamp: predictionData.timestamp || new Date().toISOString(),
      zoomTarget: predictionData.zoomTarget || { x: 0, y: 0, z: 0 },
      machineModelUrl: predictionData.machineModelUrl || '/models/machine.glb',
      confidence: predictionData.confidence || null,
      sensorData: predictionData.sensorData || null
    };

    // Emit to all connected clients
    this.io.emit('machineUpdate', failureEvent);
    
    console.log(`[${new Date().toISOString()}] Raspberry Pi Prediction Emitted:`, {
      machine: failureEvent.machineName,
      severity: failureEvent.severity,
      confidence: failureEvent.confidence,
      issue: failureEvent.issue
    });
  }

  /**
   * Switch between mock and AI mode
   * @param {boolean} useMock - true for mock mode, false for AI mode
   */
  setMode(useMock) {
    this.useMockMode = useMock;
    console.log(`✓ Switched to ${useMock ? 'MOCK' : 'AI'} mode`);
  }

  /**
   * Get current connection count
   */
  getConnectionCount() {
    return this.io ? this.io.engine.clientsCount : 0;
  }
}

export default new MachineMonitoringService();
