import React from 'react';

interface ConveyorMotorData {
  timestamp: string;
  machineName: string;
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

interface Props {
  data: ConveyorMotorData | null;
}

const ConveyorMotorCard: React.FC<Props> = ({ data }) => {
  if (!data) {
    return (
      <div className="bg-[#0a1f1a]/80 backdrop-blur-sm border border-[#00ff88]/20 rounded-xl p-4 sm:p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-[#00ff88]/10 rounded w-3/4 mb-4"></div>
          <div className="h-4 bg-[#00ff88]/10 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  const getStateColor = (state: string) => {
    switch (state) {
      case 'normal': return 'bg-[#00ff88]/20 text-[#00ff88] border-[#00ff88]/50';
      case 'stress_risk': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'critical': return 'bg-red-500/20 text-red-400 border-red-500/50';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  const getTempColor = (temp: number) => {
    if (temp > 75) return 'text-red-400';
    if (temp > 70) return 'text-yellow-400';
    return 'text-[#00ff88]';
  };

  return (
    <div className="bg-[#0a1f1a]/80 backdrop-blur-sm border border-[#00ff88]/20 rounded-xl p-4 sm:p-6 hover:border-[#00ff88]/40 transition-all">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-white">Conveyor Motor</h3>
          <p className="text-xs sm:text-sm text-gray-400">3 kW Induction Motor</p>
        </div>
        <div className={`px-2 sm:px-3 py-1 rounded-lg border text-[10px] sm:text-xs font-medium ${getStateColor(data.state)}`}>
          {data.state.replace('_', ' ').toUpperCase()}
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-2 sm:gap-4 mb-4">
        <div className="bg-[#050f0d]/80 rounded-lg p-2 sm:p-3">
          <div className="text-[10px] sm:text-xs text-gray-400 mb-1">Motor Temp</div>
          <div className={`text-lg sm:text-2xl font-bold ${getTempColor(data.data.motor_temp_c)}`}>
            {data.data.motor_temp_c}°C
          </div>
        </div>
        
        <div className="bg-[#050f0d]/80 rounded-lg p-2 sm:p-3">
          <div className="text-[10px] sm:text-xs text-gray-400 mb-1">Vibration</div>
          <div className="text-lg sm:text-2xl font-bold text-blue-400">
            {data.data.vibration_rms.toFixed(2)}
          </div>
        </div>
        
        <div className="bg-[#050f0d]/80 rounded-lg p-2 sm:p-3">
          <div className="text-[10px] sm:text-xs text-gray-400 mb-1">Current</div>
          <div className="text-lg sm:text-2xl font-bold text-purple-400">
            {data.data.current_a.toFixed(1)}A
          </div>
        </div>
        
        <div className="bg-[#050f0d]/80 rounded-lg p-2 sm:p-3">
          <div className="text-[10px] sm:text-xs text-gray-400 mb-1">Belt Speed</div>
          <div className="text-lg sm:text-2xl font-bold text-cyan-400">
            {data.data.belt_speed_pct}%
          </div>
        </div>
      </div>

      {/* Recommendation */}
      <div className="bg-[#050f0d]/80 rounded-lg p-2 sm:p-3 border-l-4 border-[#00ff88]">
        <div className="text-[10px] sm:text-xs text-gray-400 mb-1">Recommendation</div>
        <div className="text-xs sm:text-sm text-gray-200">{data.recommendation}</div>
      </div>

      {/* Confidence */}
      <div className="mt-3 flex items-center justify-between text-[10px] sm:text-xs text-gray-400">
        <span>Confidence: {(data.confidence * 100).toFixed(0)}%</span>
        <span>{new Date(data.timestamp).toLocaleTimeString()}</span>
      </div>
    </div>
  );
};

export default ConveyorMotorCard;
