import { io, Socket } from 'socket.io-client';

export interface MachineFailureEvent {
  machineName: string;
  issue: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: string;
  zoomTarget: {
    x: number;
    y: number;
    z: number;
  };
  machineModelUrl?: string;
  confidence?: number;
}

type MachineUpdateCallback = (event: MachineFailureEvent) => void;

class WebSocketService {
  private socket: Socket | null = null;
  private machineUpdateCallbacks: MachineUpdateCallback[] = [];
  private isConnected: boolean = false;

  connect(): void {
    if (this.socket?.connected) {
      console.log('WebSocket already connected');
      return;
    }

    const backendUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';
    
    this.socket = io(backendUrl, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    this.socket.on('connect', () => {
      console.log('✓ WebSocket connected');
      this.isConnected = true;
    });

    this.socket.on('disconnect', () => {
      console.log('✗ WebSocket disconnected');
      this.isConnected = false;
    });

    this.socket.on('connect_error', (error) => {
      console.error('WebSocket connection error:', error);
      this.isConnected = false;
    });

    // Listen for machine failure events
    this.socket.on('machineFailure', (event: MachineFailureEvent) => {
      console.log('Machine failure event received:', event);
      this.machineUpdateCallbacks.forEach(callback => callback(event));
    });

    // Also listen for machine update events (alternative event name)
    this.socket.on('machineUpdate', (event: MachineFailureEvent) => {
      console.log('Machine update event received:', event);
      this.machineUpdateCallbacks.forEach(callback => callback(event));
    });
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.isConnected = false;
      console.log('WebSocket disconnected');
    }
  }

  onMachineUpdate(callback: MachineUpdateCallback): void {
    this.machineUpdateCallbacks.push(callback);
  }

  offMachineUpdate(callback: MachineUpdateCallback): void {
    this.machineUpdateCallbacks = this.machineUpdateCallbacks.filter(cb => cb !== callback);
  }

  isSocketConnected(): boolean {
    return this.isConnected;
  }

  // Emit events to server (if needed)
  emit(event: string, data: any): void {
    if (this.socket?.connected) {
      this.socket.emit(event, data);
    } else {
      console.warn('Cannot emit event: socket not connected');
    }
  }
}

// Export singleton instance
const websocketService = new WebSocketService();
export default websocketService;
