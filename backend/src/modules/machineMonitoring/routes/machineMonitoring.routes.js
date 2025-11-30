import express from 'express';
import machineMonitoringController from '../controllers/machineMonitoring.controller.js';

const router = express.Router();

/**
 * POST /api/machine-monitoring/prediction
 * Receive prediction from Raspberry Pi
 */
router.post('/prediction', machineMonitoringController.receivePrediction);

/**
 * GET /api/machine-monitoring/status
 * Get monitoring service status
 */
router.get('/status', machineMonitoringController.getStatus);

/**
 * GET /api/machine-monitoring/mode
 * Get current mode (mock or AI)
 */
router.get('/mode', machineMonitoringController.getMode);

/**
 * POST /api/machine-monitoring/mode
 * Set mode (mock or AI)
 */
router.post('/mode', machineMonitoringController.setMode);

export default router;
