import { MachineFailureEvent } from '../models/MachineFailureEvent.js';

/**
 * Generate a mock machine failure event
 */
export function generateMockFailureEvent() {
  return new MachineFailureEvent(
    'Industrial Conveyor Belt A1',
    'Bearing wear detected - immediate maintenance required',
    'critical',
    { x: 2, y: 3, z: 1 }, // Specific coordinates on the conveyor
    '/models/industrial_conveyor_belt.glb'
  );
}
