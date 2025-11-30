/**
 * Mock Data Generators for Tunisian Olive Mill Scenarios
 * Generates realistic sensor data for testing without physical IoT devices
 */

/**
 * Scenario 1: Overworked Conveyor Motor
 * Monitors: motor temp, vibration, current, room temp, belt speed
 */
export function generateConveyorMotorData() {
  const baseTemp = 60 + Math.random() * 5;
  const roomTemp = 25 + Math.random() * 10;
  const vibration = 0.15 + Math.random() * 0.15;
  const current = 4.0 + Math.random() * 2.0;
  const beltSpeed = 95 + Math.random() * 5;
  
  // Determine state based on thresholds
  let state = 'normal';
  let confidence = 0.95;
  
  if (baseTemp > 70 || vibration > 0.25 || current > 5.5) {
    state = 'stress_risk';
    confidence = 0.85;
  }
  
  if (baseTemp > 75 || vibration > 0.30 || current > 6.0) {
    state = 'critical';
    confidence = 0.92;
  }
  
  return {
    timestamp: new Date().toISOString(),
    machineId: 'conveyor_motor_01',
    machineName: 'Olive Conveyor Motor',
    scenario: 'conveyor_motor',
    data: {
      motor_temp_c: parseFloat(baseTemp.toFixed(1)),
      vibration_rms: parseFloat(vibration.toFixed(2)),
      current_a: parseFloat(current.toFixed(1)),
      room_temp_c: parseFloat(roomTemp.toFixed(1)),
      belt_speed_pct: parseFloat(beltSpeed.toFixed(0))
    },
    state,
    confidence,
    recommendation: state === 'critical' 
      ? 'Immediate shutdown recommended - motor overheating'
      : state === 'stress_risk'
      ? 'Schedule maintenance within 24 hours'
      : 'Normal operation'
  };
}

/**
 * Scenario 2: Misaligned Cooling/Transfer Pump
 * Monitors: 3-axis vibration, pump temp, current, maintenance hours
 */
export function generatePumpData() {
  const vib_x = 0.10 + Math.random() * 0.15;
  const vib_y = 0.08 + Math.random() * 0.15;
  const vib_z = 0.07 + Math.random() * 0.12;
  const pumpTemp = 45 + Math.random() * 8;
  const current = 6.0 + Math.random() * 0.8;
  const hoursSinceMaintenance = Math.floor(Math.random() * 300);
  
  let state = 'healthy';
  let confidence = 0.93;
  
  // Check for misalignment (uneven vibration across axes)
  const vibDiff = Math.max(vib_x, vib_y, vib_z) - Math.min(vib_x, vib_y, vib_z);
  
  if (vibDiff > 0.08 || hoursSinceMaintenance > 200) {
    state = 'alignment_risk';
    confidence = 0.87;
  }
  
  if (vibDiff > 0.12 || hoursSinceMaintenance > 250 || pumpTemp > 52) {
    state = 'critical';
    confidence = 0.91;
  }
  
  return {
    timestamp: new Date().toISOString(),
    machineId: 'pump_01',
    machineName: 'Cooling Transfer Pump',
    scenario: 'pump_health',
    data: {
      vib_x_rms: parseFloat(vib_x.toFixed(2)),
      vib_y_rms: parseFloat(vib_y.toFixed(2)),
      vib_z_rms: parseFloat(vib_z.toFixed(2)),
      pump_temp_c: parseFloat(pumpTemp.toFixed(1)),
      current_a: parseFloat(current.toFixed(1)),
      hours_since_maintenance: hoursSinceMaintenance
    },
    state,
    confidence,
    recommendation: state === 'critical'
      ? 'Stop pump and check alignment immediately'
      : state === 'alignment_risk'
      ? 'Schedule alignment check and maintenance'
      : 'Normal operation'
  };
}

/**
 * Scenario 3: Context-Aware Motor Heat
 * Monitors: room temp, humidity, motor temp, current, shift
 */
export function generateContextualMotorData() {
  const roomTemp = 24 + Math.random() * 13;
  const humidity = 35 + Math.random() * 20;
  const motorTemp = 58 + Math.random() * 28;
  const current = 4.0 + Math.random() * 0.5;
  const shift = Math.random() > 0.5 ? 1 : 2; // Day or night shift
  
  let state = 'normal_for_conditions';
  let confidence = 0.90;
  
  // Context-aware thresholds
  const tempThreshold = roomTemp > 32 ? 80 : 70; // Higher threshold in hot conditions
  
  if (motorTemp > tempThreshold) {
    state = 'too_hot_for_conditions';
    confidence = 0.88;
  }
  
  if (motorTemp > 85) {
    state = 'critical';
    confidence = 0.94;
  }
  
  return {
    timestamp: new Date().toISOString(),
    machineId: 'conveyor_motor_01',
    machineName: 'Olive Conveyor Motor (Contextual)',
    scenario: 'contextual_motor',
    data: {
      room_temp_c: parseFloat(roomTemp.toFixed(1)),
      room_humidity_pct: parseFloat(humidity.toFixed(0)),
      motor_temp_c: parseFloat(motorTemp.toFixed(1)),
      current_a: parseFloat(current.toFixed(1)),
      shift
    },
    state,
    confidence,
    recommendation: state === 'critical'
      ? 'Emergency shutdown - motor critically overheated'
      : state === 'too_hot_for_conditions'
      ? 'Reduce load or improve ventilation'
      : 'Operating within normal parameters for current conditions'
  };
}

/**
 * Scenario 4: Fall Detection near Decanter/Press
 * Monitors: torso angle, body height, vertical speed, posture time, danger zone
 */
export function generateFallDetectionData() {
  const torsoAngle = 5 + Math.random() * 75;
  const bodyHeight = 0.35 + Math.random() * 0.65;
  const verticalSpeed = Math.random() * 2.5;
  const timeInLowPosture = Math.random() * 5;
  const inDangerZone = Math.random() > 0.3 ? 1 : 0;
  
  let state = 'normal_movement';
  let confidence = 0.96;
  let workerId = `worker_${Math.floor(Math.random() * 5) + 1}`;
  
  // Fall detection logic
  if (torsoAngle > 60 && bodyHeight < 0.5 && verticalSpeed > 1.5) {
    state = 'fall';
    confidence = 0.93;
  } else if (torsoAngle > 45 && timeInLowPosture > 3) {
    state = 'potential_fall';
    confidence = 0.78;
  }
  
  return {
    timestamp: new Date().toISOString(),
    workerId,
    zone: 'decanter_press_area',
    scenario: 'fall_detection',
    data: {
      torso_angle_deg: parseFloat(torsoAngle.toFixed(0)),
      body_height_rel: parseFloat(bodyHeight.toFixed(2)),
      vertical_speed: parseFloat(verticalSpeed.toFixed(2)),
      time_in_low_posture_s: parseFloat(timeInLowPosture.toFixed(1)),
      in_danger_zone: inDangerZone
    },
    state,
    confidence,
    severity: state === 'fall' ? 'critical' : state === 'potential_fall' ? 'warning' : 'normal',
    recommendation: state === 'fall'
      ? 'EMERGENCY: Worker fall detected - dispatch medical assistance'
      : state === 'potential_fall'
      ? 'Monitor worker - possible fatigue or unsafe posture'
      : 'Normal worker movement'
  };
}

/**
 * Scenario 5: Crowding Detection at Bottling Line
 * Monitors: people count, avg distance, time over limit, line speed, conveyor proximity
 */
export function generateCrowdingData() {
  const peopleInZone = Math.floor(Math.random() * 7);
  const avgDistance = 0.5 + Math.random() * 1.5;
  const timeOverLimit = Math.random() * 25;
  const lineSpeed = 70 + Math.random() * 30;
  const nearConveyorRatio = Math.random();
  
  let state = 'safe';
  let confidence = 0.92;
  
  // Crowding detection logic
  if (peopleInZone > 4 && avgDistance < 1.0) {
    state = 'crowding_risk';
    confidence = 0.86;
  }
  
  if (peopleInZone > 5 && avgDistance < 0.7 && nearConveyorRatio > 0.75) {
    state = 'critical';
    confidence = 0.90;
  }
  
  return {
    timestamp: new Date().toISOString(),
    zone: 'bottling_line',
    scenario: 'crowding_detection',
    data: {
      people_in_zone: peopleInZone,
      avg_distance_m: parseFloat(avgDistance.toFixed(1)),
      time_over_limit_s: parseFloat(timeOverLimit.toFixed(0)),
      line_speed_pct: parseFloat(lineSpeed.toFixed(0)),
      near_conveyor_ratio: parseFloat(nearConveyorRatio.toFixed(2))
    },
    state,
    confidence,
    severity: state === 'critical' ? 'critical' : state === 'crowding_risk' ? 'warning' : 'normal',
    recommendation: state === 'critical'
      ? 'ALERT: Dangerous crowding - reduce personnel or slow line'
      : state === 'crowding_risk'
      ? 'Warning: Crowding detected - redistribute workers'
      : 'Safe working conditions'
  };
}

/**
 * Generate all scenarios data at once
 */
export function generateAllScenariosData() {
  return {
    timestamp: new Date().toISOString(),
    scenarios: {
      conveyorMotor: generateConveyorMotorData(),
      pump: generatePumpData(),
      contextualMotor: generateContextualMotorData(),
      fallDetection: generateFallDetectionData(),
      crowding: generateCrowdingData()
    }
  };
}
