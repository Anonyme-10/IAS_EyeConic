import React from 'react';

interface PumpData {
  timestamp: string;
  machineName: string;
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

interface Props {
  data: PumpData | null;
}

const PumpHealthCard: React.FC<Props> = ({ data }) => {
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
      case 'healthy': return 'bg-[#00ff88]/20 text-[#00ff88] border-[#00ff88]/50';
      case 'alignment_risk': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'critical': return 'bg-red-500/20 text-red-400 border-red-500/50';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  const maxVib = Math.max(data.data.vib_x_rms, data.data.vib_y_rms, data.data.vib_z_rms);

  return (
    <div className="bg-[#0a1f1a]/80 backdrop-blur-sm border border-[#00ff88]/20 rounded-xl p-4 sm:p-6 hover:border-[#00ff88]/40 transition-all">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-white">Transfer Pump</h3>
          <p className="text-xs sm:text-sm text-gray-400">5 kW Centrifugal Pump</p>
        </div>
        <div className={`px-2 sm:px-3 py-1 rounded-lg border text-[10px] sm:text-xs font-medium ${getStateColor(data.state)}`}>
          {data.state.replace('_', ' ').toUpperCase()}
        </div>
      </div>

      {/* 3-Axis Vibration */}
      <div className="mb-4">
        <div className="text-[10px] sm:text-xs text-gray-400 mb-2">3-Axis Vibration (RMS)</div>
        <div className="space-y-2">
          <div>
            <div className="flex justify-between text-[10px] sm:text-xs mb-1">
              <span className="text-red-400">X-Axis</span>
              <span className="text-gray-300">{data.data.vib_x_rms.toFixed(2)}</span>
            </div>
            <div className="h-1.5 sm:h-2 bg-[#050f0d] rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-red-500 to-red-400"
                style={{ width: `${(data.data.vib_x_rms / maxVib) * 100}%` }}
              />
            </div>
          </div>
          
          <div>
            <div className="flex justify-between text-[10px] sm:text-xs mb-1">
              <span className="text-[#00ff88]">Y-Axis</span>
              <span className="text-gray-300">{data.data.vib_y_rms.toFixed(2)}</span>
            </div>
            <div className="h-1.5 sm:h-2 bg-[#050f0d] rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#00ff88] to-[#00cc6a]"
                style={{ width: `${(data.data.vib_y_rms / maxVib) * 100}%` }}
              />
            </div>
          </div>
          
          <div>
            <div className="flex justify-between text-[10px] sm:text-xs mb-1">
              <span className="text-blue-400">Z-Axis</span>
              <span className="text-gray-300">{data.data.vib_z_rms.toFixed(2)}</span>
            </div>
            <div className="h-1.5 sm:h-2 bg-[#050f0d] rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 to-blue-400"
                style={{ width: `${(data.data.vib_z_rms / maxVib) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Other Metrics */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4">
        <div className="bg-[#050f0d]/80 rounded-lg p-2 text-center">
          <div className="text-[10px] sm:text-xs text-gray-400">Temp</div>
          <div className="text-base sm:text-lg font-bold text-orange-400">{data.data.pump_temp_c}°C</div>
        </div>
        <div className="bg-[#050f0d]/80 rounded-lg p-2 text-center">
          <div className="text-[10px] sm:text-xs text-gray-400">Current</div>
          <div className="text-base sm:text-lg font-bold text-purple-400">{data.data.current_a.toFixed(1)}A</div>
        </div>
        <div className="bg-[#050f0d]/80 rounded-lg p-2 text-center">
          <div className="text-[10px] sm:text-xs text-gray-400">Maint</div>
          <div className="text-base sm:text-lg font-bold text-cyan-400">{data.data.hours_since_maintenance}h</div>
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

export default PumpHealthCard;
