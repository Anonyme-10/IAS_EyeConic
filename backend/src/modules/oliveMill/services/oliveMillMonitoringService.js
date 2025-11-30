import {
    generateConveyorMotorData,
    generatePumpData,
    generateContextualMotorData,
    generateFallDetectionData,
    generateCrowdingData
} from '../utils/oliveMillMockData.js';

/**
 * Olive Mill Monitoring Service
 * Manages real-time monitoring of all 5 safety scenarios
 */
class OliveMillMonitoringService {
  constructor() {
    this.io = null;
    this.intervals = {};
    this.isActive = false;
    this.currentData = {
      conveyorMotor: null,
      pump: null,
      contextualMotor: null,
      fallDetection: null,
      crowding: null
    };
    this.alertHistory = [];
  }

  /**
   * Initialize the service with Socket.IO instance
   */
  initialize(io) {
    this.io = io;
    this.isActive = true;
    console.log('✓ Olive Mill Monitoring Service initialized');
  }

  /**
   * Start emitting data for all scenarios
   */
  startMonitoring() {
    if (!this.io) {
      throw new Error('Socket.IO not initialized. Call initialize() first.');
    }

    console.log('🫒 Starting Olive Mill Monitoring...');
    console.log('  Monitoring 5 scenarios:');
    console.log('  1. Conveyor Motor Health');
    console.log('  2. Pump Alignment');
    console.log('  3. Contextual Motor Heat');
    console.log('  4. Worker Fall Detection');
    console.log('  5. Crowding at Bottling Line');

    // Emit data every 5 seconds for each scenario
    this.intervals.conveyorMotor = setInterval(() => {
      this.emitConveyorMotorUpdate();
    }, 5000);

    this.intervals.pump = setInterval(() => {
      this.emitPumpUpdate();
    }, 5000);

    this.intervals.contextualMotor = setInterval(() => {
      this.emitContextualMotorUpdate();
    }, 7000);

    this.intervals.fallDetection = setInterval(() => {
      this.emitFallDetectionUpdate();
    }, 3000); // More frequent for safety

    this.intervals.crowding = setInterval(() => {
      this.emitCrowdingUpdate();
    }, 4000);

    // Emit initial data immediately
    this.emitConveyorMotorUpdate();
    this.emitPumpUpdate();
    this.emitContextualMotorUpdate();
    this.emitFallDetectionUpdate();
    this.emitCrowdingUpdate();
  }

  /**
   * Emit conveyor motor update
   */
  emitConveyorMotorUpdate() {
    const data = generateConveyorMotorData();
    this.currentData.conveyorMotor = data;
    
    this.io.emit('conveyorMotorUpdate', data);
    
    if (data.state !== 'normal') {
      this.logAlert(data);
      console.log(`⚠️  Conveyor Motor: ${data.state} (confidence: ${(data.confidence * 100).toFixed(0)}%)`);
    }
  }

  /**
   * Emit pump health update
   */
  emitPumpUpdate() {
    const data = generatePumpData();
    this.currentData.pump = data;
    
    this.io.emit('pumpHealthUpdate', data);
    
    if (data.state !== 'healthy') {
      this.logAlert(data);
      console.log(`⚠️  Pump: ${data.state} (confidence: ${(data.confidence * 100).toFixed(0)}%)`);
    }
  }

  /**
   * Emit contextual motor update
   */
  emitContextualMotorUpdate() {
    const data = generateContextualMotorData();
    this.currentData.contextualMotor = data;
    
    this.io.emit('contextualMotorUpdate', data);
    
    if (data.state !== 'normal_for_conditions') {
      this.logAlert(data);
      console.log(`⚠️  Contextual Motor: ${data.state} (confidence: ${(data.confidence * 100).toFixed(0)}%)`);
    }
  }

  /**
   * Emit fall detection update
   */
  emitFallDetectionUpdate() {
    const data = generateFallDetectionData();
    this.currentData.fallDetection = data;
    
    this.io.emit('fallDetectionUpdate', data);
    
    if (data.state === 'fall') {
      this.logAlert(data);
      console.log(`🚨 FALL DETECTED: ${data.workerId} in ${data.zone}`);
    } else if (data.state === 'potential_fall') {
      this.logAlert(data);
      console.log(`⚠️  Potential fall risk: ${data.workerId}`);
    }
  }

  /**
   * Emit crowding detection update
   */
  emitCrowdingUpdate() {
    const data = generateCrowdingData();
    this.currentData.crowding = data;
    
    this.io.emit('crowdingUpdate', data);
    
    if (data.state !== 'safe') {
      this.logAlert(data);
      console.log(`⚠️  Crowding: ${data.state} - ${data.data.people_in_zone} people in zone`);
    }
  }

  /**
   * Log alert to history
   */
  logAlert(data) {
    const alert = {
      id: `alert_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: data.timestamp,
      scenario: data.scenario,
      state: data.state,
      severity: data.severity || (data.state === 'critical' ? 'critical' : 'warning'),
      confidence: data.confidence,
      recommendation: data.recommendation,
      data: data.data
    };

    this.alertHistory.unshift(alert);
    
    // Keep only last 100 alerts
    if (this.alertHistory.length > 100) {
      this.alertHistory = this.alertHistory.slice(0, 100);
    }

    // Emit alert to frontend
    this.io.emit('newAlert', alert);
  }

  /**
   * Get current status of all scenarios
   */
  getDashboardSummary() {
    const criticalAlerts = this.alertHistory.filter(a => a.severity === 'critical').length;
    const warningAlerts = this.alertHistory.filter(a => a.severity === 'warning').length;

    return {
      timestamp: new Date().toISOString(),
      status: 'active',
      scenarios: this.currentData,
      alerts: {
        critical: criticalAlerts,
        warning: warningAlerts,
        total: this.alertHistory.length
      },
      recentAlerts: this.alertHistory.slice(0, 10)
    };
  }

  /**
   * Get specific scenario data
   */
  getScenarioData(scenario) {
    return this.currentData[scenario] || null;
  }

  /**
   * Get alert history
   */
  getAlertHistory(limit = 50) {
    return this.alertHistory.slice(0, limit);
  }

  /**
   * Stop monitoring
   */
  stopMonitoring() {
    Object.keys(this.intervals).forEach(key => {
      if (this.intervals[key]) {
        clearInterval(this.intervals[key]);
      }
    });
    this.intervals = {};
    console.log('✓ Olive Mill Monitoring stopped');
  }

  /**
   * Check if service is running
   */
  isRunning() {
    return this.isActive && Object.keys(this.intervals).length > 0;
  }
}

export default new OliveMillMonitoringService();
