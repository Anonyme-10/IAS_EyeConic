import React from 'react';

interface ConveyorMotorData {
  state: string;
  data: {
    motor_temp_c: number;
    vibration_rms: number;
  };
}

interface PumpData {
  state: string;
  data: {
    pump_temp_c: number;
    hours_since_maintenance: number;
  };
}

interface FallDetectionData {
  state: string;
  workerId: string;
}

interface CrowdingData {
  state: string;
  data: {
    people_in_zone: number;
  };
}

interface Alert {
  severity: string;
}

interface Props {
  conveyorMotor: ConveyorMotorData | null;
  pump: PumpData | null;
  fallDetection: FallDetectionData | null;
  crowding: CrowdingData | null;
  alerts: Alert[];
  isConnected: boolean;
}

const SystemOverview: React.FC<Props> = ({
  conveyorMotor,
  pump,
  fallDetection,
  crowding,
  alerts,
  isConnected
}) => {
  // Calculate overall system health
  const calculateSystemHealth = () => {
    let healthScore = 100;
    let issues: string[] = [];

    // Check conveyor motor
    if (conveyorMotor) {
      if (conveyorMotor.state === 'critical') {
        healthScore -= 30;
        issues.push('Motor critical');
      } else if (conveyorMotor.state === 'stress_risk') {
        healthScore -= 15;
        issues.push('Motor stress');
      }
    }

    // Check pump
    if (pump) {
      if (pump.state === 'critical') {
        healthScore -= 30;
        issues.push('Pump critical');
      } else if (pump.state === 'alignment_risk') {
        healthScore -= 15;
        issues.push('Pump alignment');
      }
    }

    // Check worker safety
    if (fallDetection?.state === 'fall') {
      healthScore -= 25;
      issues.push('Fall detected');
    }

    if (crowding?.state === 'critical') {
      healthScore -= 20;
      issues.push('Crowding');
    } else if (crowding?.state === 'crowding_risk') {
      healthScore -= 10;
      issues.push('Crowd warning');
    }

    return { score: Math.max(0, healthScore), issues };
  };

  const { score: healthScore, issues } = calculateSystemHealth();

  const getHealthColor = (score: number) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    if (score >= 40) return 'text-orange-400';
    return 'text-red-400';
  };

  const getHealthLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Critical';
  };

  // Count machines by status
  const machineStatus = {
    healthy: 0,
    warning: 0,
    critical: 0
  };

  if (conveyorMotor) {
    if (conveyorMotor.state === 'normal') machineStatus.healthy++;
    else if (conveyorMotor.state === 'critical') machineStatus.critical++;
    else machineStatus.warning++;
  }

  if (pump) {
    if (pump.state === 'healthy') machineStatus.healthy++;
    else if (pump.state === 'critical') machineStatus.critical++;
    else machineStatus.warning++;
  }

  // Worker safety status
  const workerSafe = fallDetection?.state === 'normal_movement';
  const crowdingSafe = crowding?.state === 'safe';

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6">
      <h3 className="text-xl font-semibold text-white mb-6">🏭 System Overview</h3>

      {/* Main Health Score */}
      <div className="flex items-center gap-6 mb-6">
        <div className="relative w-24 h-24">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="48"
              cy="48"
              r="40"
              fill="none"
              stroke="#374151"
              strokeWidth="8"
            />
            <circle
              cx="48"
              cy="48"
              r="40"
              fill="none"
              stroke={healthScore >= 80 ? '#22c55e' : healthScore >= 60 ? '#eab308' : healthScore >= 40 ? '#f97316' : '#ef4444'}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${healthScore * 2.51} 251`}
              className="transition-all duration-500"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={`text-2xl font-bold ${getHealthColor(healthScore)}`}>
              {healthScore}%
            </span>
          </div>
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className={`text-2xl font-bold ${getHealthColor(healthScore)}`}>
              {getHealthLabel(healthScore)}
            </span>
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'} animate-pulse`} />
          </div>
          <p className="text-gray-400 text-sm mb-2">Overall System Health</p>
          {issues.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {issues.map((issue, idx) => (
                <span 
                  key={idx}
                  className="px-2 py-0.5 bg-red-500/20 text-red-400 text-xs rounded-full"
                >
                  {issue}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Status Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {/* Machine Status */}
        <div className="bg-gray-900/50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg">⚙️</span>
            <span className="text-sm font-medium text-gray-300">Machines</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400">Healthy</span>
              <span className="text-sm font-bold text-green-400">{machineStatus.healthy}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400">Warning</span>
              <span className="text-sm font-bold text-yellow-400">{machineStatus.warning}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400">Critical</span>
              <span className="text-sm font-bold text-red-400">{machineStatus.critical}</span>
            </div>
          </div>
        </div>

        {/* Worker Safety */}
        <div className="bg-gray-900/50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg">👷</span>
            <span className="text-sm font-medium text-gray-300">Worker Safety</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400">Fall Status</span>
              <span className={`text-sm font-bold ${workerSafe ? 'text-green-400' : 'text-red-400'}`}>
                {workerSafe ? 'Safe' : 'Alert!'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400">Crowding</span>
              <span className={`text-sm font-bold ${crowdingSafe ? 'text-green-400' : 'text-yellow-400'}`}>
                {crowdingSafe ? 'Clear' : 'Warning'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400">People in Zone</span>
              <span className="text-sm font-bold text-blue-400">
                {crowding?.data?.people_in_zone ?? '--'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Alert Summary */}
      <div className="bg-gray-900/50 rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-lg">📋</span>
            <span className="text-sm font-medium text-gray-300">Alert Summary</span>
          </div>
          <span className="text-xs text-gray-400">{alerts.length} total</span>
        </div>
        
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center">
            <div className="text-2xl font-bold text-red-400">
              {alerts.filter(a => a.severity === 'critical').length}
            </div>
            <div className="text-xs text-gray-400">Critical</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-400">
              {alerts.filter(a => a.severity === 'warning').length}
            </div>
            <div className="text-xs text-gray-400">Warning</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">
              {alerts.filter(a => a.severity === 'normal').length}
            </div>
            <div className="text-xs text-gray-400">Info</div>
          </div>
        </div>
      </div>

      {/* Quick Stats Bar */}
      <div className="mt-4 flex items-center justify-between text-xs text-gray-400">
        <span>Last update: {new Date().toLocaleTimeString()}</span>
        <span className="flex items-center gap-1">
          <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'}`} />
          {isConnected ? 'Live' : 'Offline'}
        </span>
      </div>
    </div>
  );
};

export default SystemOverview;
