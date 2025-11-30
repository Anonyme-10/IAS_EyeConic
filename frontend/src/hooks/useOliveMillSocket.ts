import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';

interface ConveyorMotorData {
  timestamp: string;
  machineId: string;
  machineName: string;
  scenario: string;
  data: {
    motor_temp_c: number;
    vibration_rms: number;
    current_a: number;
    room_temp_c: number;
    belt_speed_pct: number;
  };
  state: string;
  confidence: number;
  recommendation: string;
}

interface PumpData {
  timestamp: string;
  machineId: string;
  machineName: string;
  scenario: string;
  data: {
    vib_x_rms: number;
    vib_y_rms: number;
    vib_z_rms: number;
    pump_temp_c: number;
    current_a: number;
    hours_since_maintenance: number;
  };
  state: string;
  confidence: number;
  recommendation: string;
}

interface ContextualMotorData {
  timestamp: string;
  machineId: string;
  machineName: string;
  scenario: string;
  data: {
    room_temp_c: number;
    room_humidity_pct: number;
    motor_temp_c: number;
    current_a: number;
    shift: number;
  };
  state: string;
  confidence: number;
  recommendation: string;
}

interface FallDetectionData {
  timestamp: string;
  workerId: string;
  zone: string;
  scenario: string;
  data: {
    torso_angle_deg: number;
    body_height_rel: number;
    vertical_speed: number;
    time_in_low_posture_s: number;
    in_danger_zone: number;
  };
  state: string;
  confidence: number;
  severity: string;
  recommendation: string;
}

interface CrowdingData {
  timestamp: string;
  zone: string;
  scenario: string;
  data: {
    people_in_zone: number;
    avg_distance_m: number;
    time_over_limit_s: number;
    line_speed_pct: number;
    near_conveyor_ratio: number;
  };
  state: string;
  confidence: number;
  severity: string;
  recommendation: string;
}

interface Alert {
  id: string;
  timestamp: string;
  scenario: string;
  state: string;
  severity: string;
  confidence: number;
  recommendation: string;
  data: any;
}

interface UseOliveMillSocketReturn {
  conveyorMotor: ConveyorMotorData | null;
  pump: PumpData | null;
  contextualMotor: ContextualMotorData | null;
  fallDetection: FallDetectionData | null;
  crowding: CrowdingData | null;
  alerts: Alert[];
  isConnected: boolean;
  error: string | null;
}

export function useOliveMillSocket(): UseOliveMillSocketReturn {
  const [, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [conveyorMotor, setConveyorMotor] = useState<ConveyorMotorData | null>(null);
  const [pump, setPump] = useState<PumpData | null>(null);
  const [contextualMotor, setContextualMotor] = useState<ContextualMotorData | null>(null);
  const [fallDetection, setFallDetection] = useState<FallDetectionData | null>(null);
  const [crowding, setCrowding] = useState<CrowdingData | null>(null);
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';
    
    const socketInstance = io(backendUrl, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    socketInstance.on('connect', () => {
      console.log('✓ Socket connected to olive mill monitoring');
      setIsConnected(true);
      setError(null);
    });

    socketInstance.on('disconnect', () => {
      console.log('✗ Socket disconnected');
      setIsConnected(false);
    });

    socketInstance.on('connect_error', (err) => {
      console.error('Socket connection error:', err);
      setError('Failed to connect to server');
      setIsConnected(false);
    });

    // Listen for conveyor motor updates
    socketInstance.on('conveyorMotorUpdate', (data: ConveyorMotorData) => {
      setConveyorMotor(data);
    });

    // Listen for pump updates
    socketInstance.on('pumpHealthUpdate', (data: PumpData) => {
      setPump(data);
    });

    // Listen for contextual motor updates
    socketInstance.on('contextualMotorUpdate', (data: ContextualMotorData) => {
      setContextualMotor(data);
    });

    // Listen for fall detection updates
    socketInstance.on('fallDetectionUpdate', (data: FallDetectionData) => {
      setFallDetection(data);
    });

    // Listen for crowding updates
    socketInstance.on('crowdingUpdate', (data: CrowdingData) => {
      setCrowding(data);
    });

    // Listen for new alerts
    socketInstance.on('newAlert', (alert: Alert) => {
      setAlerts((prev) => [alert, ...prev].slice(0, 50)); // Keep last 50 alerts
    });

    setSocket(socketInstance);

    return () => {
      socketInstance.disconnect();
    };
  }, []);

  return {
    conveyorMotor,
    pump,
    contextualMotor,
    fallDetection,
    crowding,
    alerts,
    isConnected,
    error,
  };
}
