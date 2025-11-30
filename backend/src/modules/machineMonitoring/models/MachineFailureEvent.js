/**
 * Machine failure prediction event structure
 * @typedef {Object} MachineFailureEvent
 * @property {string} machineName - Name of the machine
 * @property {string} issue - Description of the problem
 * @property {string} severity - 'low' | 'medium' | 'high' | 'critical'
 * @property {string} timestamp - ISO timestamp
 * @property {Object} zoomTarget - 3D coordinates {x, y, z}
 * @property {string} machineModelUrl - Path to GLB model
 */

export class MachineFailureEvent {
  constructor(machineName, issue, severity, zoomTarget, machineModelUrl) {
    this.machineName = machineName;
    this.issue = issue;
    this.severity = severity;
    this.timestamp = new Date().toISOString();
    this.zoomTarget = zoomTarget;
    this.machineModelUrl = machineModelUrl;
  }
}
