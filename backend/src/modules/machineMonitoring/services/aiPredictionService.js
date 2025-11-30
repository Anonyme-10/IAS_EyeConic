/**
 * AI Prediction Service
 * 
 * This service receives predictions FROM the Raspberry Pi.
 * The AI model runs ON the Raspberry Pi, not in this backend.
 * 
 * INTEGRATION NOTES FOR AI TEAM:
 * ===============================
 * 
 * Hardware: Raspberry Pi with AI Model + IoT Sensors
 * 
 * Your Raspberry Pi should:
 * 1. Collect sensor data from IoT devices
 * 2. Run your trained ML model locally on the Pi
 * 3. Send predictions to this backend via HTTP POST or MQTT
 * 
 * Prediction Format (from Raspberry Pi):
 * {
 *   machineName: "Conveyor Belt A1",
 *   issue: "Bearing wear detected",
 *   severity: "high",  // low | medium | high | critical
 *   confidence: 0.87,
 *   machineId: "machine_01",
 *   timestamp: "2025-11-27T10:30:00.000Z",
 *   sensorData: {
 *     vibration: { x, y, z, magnitude },
 *     temperature: number,
 *     acoustic: number,
 *     pressure: number
 *   }
 * }
 * 
 * DO NOT MODIFY:
 * - The receivePrediction() method signature
 * - The emitPrediction() method
 * 
 * YOU SHOULD MODIFY:
 * - Connection method (HTTP/MQTT) in startListening()
 */

class AIPredictionService {
  constructor() {
    this.isActive = false;
    this.predictionCallback = null;
  }

  /**
   * Initialize the service
   * No model loading needed - model runs on Raspberry Pi
   */
  async initialize() {
    console.log('⚠ AI Prediction Service ready to receive predictions');
    console.log('  Waiting for Raspberry Pi to send predictions...');
    
    this.isActive = true;
    console.log('✓ AI Prediction Service initialized');
  }

  /**
   * Set callback for when predictions are received
   */
  onPrediction(callback) {
    this.predictionCallback = callback;
  }

  /**
   * Start listening for predictions from Raspberry Pi
   * This will be called from server.js with the appropriate connection
   */
  startListening() {
    if (!this.isActive) {
      throw new Error('AI Prediction Service not initialized');
    }

    console.log('✓ Listening for predictions from Raspberry Pi');
    console.log('  Send predictions via HTTP POST to /api/prediction');
    console.log('  Or via MQTT to topic: predictions/machine');
  }

  /**
   * Receive a prediction from Raspberry Pi
   * This is called by the HTTP endpoint or MQTT handler
   * 
   * @param {Object} predictionData - Prediction from Raspberry Pi
   */
  receivePrediction(predictionData) {
    console.log(`[${new Date().toISOString()}] Prediction received from Raspberry Pi:`, {
      machine: predictionData.machineName,
      severity: predictionData.severity,
      confidence: predictionData.confidence
    });

    // Forward to backend for WebSocket emission
    this.emitPrediction(predictionData);
  }

  /**
   * Emit prediction to backend
   * DO NOT MODIFY THIS METHOD
   */
  emitPrediction(predictionData) {
    if (this.predictionCallback) {
      this.predictionCallback(predictionData);
    }
  }

  /**
   * Stop the service
   */
  stop() {
    this.isActive = false;
    console.log('✓ AI Prediction Service stopped');
  }

  /**
   * Check if service is running
   */
  isRunning() {
    return this.isActive;
  }
}

export default new AIPredictionService();
