import express from 'express';
import oliveMillController from '../controllers/oliveMill.controller.js';

const router = express.Router();

/**
 * GET /api/olive-mill/dashboard-summary
 * Get overview of all systems and recent alerts
 */
router.get('/dashboard-summary', oliveMillController.getDashboardSummary);

/**
 * GET /api/olive-mill/conveyor-status
 * Get current conveyor motor status
 */
router.get('/conveyor-status', oliveMillController.getConveyorStatus);

/**
 * GET /api/olive-mill/pump-status
 * Get current pump health status
 */
router.get('/pump-status', oliveMillController.getPumpStatus);

/**
 * GET /api/olive-mill/safety-alerts
 * Get active safety alerts (fall detection + crowding)
 */
router.get('/safety-alerts', oliveMillController.getSafetyAlerts);

/**
 * GET /api/olive-mill/alerts/history
 * Get alert history with optional limit
 */
router.get('/alerts/history', oliveMillController.getAlertHistory);

/**
 * GET /api/olive-mill/scenario/:scenarioName
 * Get specific scenario data
 */
router.get('/scenario/:scenarioName', oliveMillController.getScenarioData);

export default router;
