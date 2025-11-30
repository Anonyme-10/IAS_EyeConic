import oliveMillMonitoringService from '../services/oliveMillMonitoringService.js';

/**
 * Get overview of all systems and recent alerts
 */
const getDashboardSummary = (req, res) => {
  try {
    const summary = oliveMillMonitoringService.getDashboardSummary();
    res.json(summary);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get current conveyor motor status
 */
const getConveyorStatus = (req, res) => {
  try {
    const data = oliveMillMonitoringService.getScenarioData('conveyorMotor');
    if (!data) {
      return res.status(404).json({ error: 'No data available yet' });
    }
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get current pump health status
 */
const getPumpStatus = (req, res) => {
  try {
    const data = oliveMillMonitoringService.getScenarioData('pump');
    if (!data) {
      return res.status(404).json({ error: 'No data available yet' });
    }
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get active safety alerts (fall detection + crowding)
 */
const getSafetyAlerts = (req, res) => {
  try {
    const fallData = oliveMillMonitoringService.getScenarioData('fallDetection');
    const crowdingData = oliveMillMonitoringService.getScenarioData('crowding');
    
    res.json({
      timestamp: new Date().toISOString(),
      fallDetection: fallData,
      crowding: crowdingData
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get alert history with optional limit
 */
const getAlertHistory = (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const alerts = oliveMillMonitoringService.getAlertHistory(limit);
    res.json({
      total: alerts.length,
      alerts
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Get specific scenario data
 */
const getScenarioData = (req, res) => {
  try {
    const { scenarioName } = req.params;
    const data = oliveMillMonitoringService.getScenarioData(scenarioName);
    
    if (!data) {
      return res.status(404).json({ 
        error: `Scenario '${scenarioName}' not found or no data available` 
      });
    }
    
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export default {
  getDashboardSummary,
  getConveyorStatus,
  getPumpStatus,
  getSafetyAlerts,
  getAlertHistory,
  getScenarioData
};
