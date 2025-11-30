import React from 'react';

interface ContextualMotorData {
  timestamp: string;
  machineName: string;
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

interface Props {
  data: ContextualMotorData | null;
}

const ContextualMotorCard: React.FC<Props> = ({ data }) => {
  if (!data) {
    return (
      <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-700 rounded w-3/4 mb-4"></div>
          <div className="h-4 bg-gray-700 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  const getStateColor = (state: string) => {
    switch (state) {
      case 'normal_for_conditions': return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'too_hot_for_conditions': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'critical': return 'bg-red-500/20 text-red-400 border-red-500/50';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  const getTempColor = (temp: number) => {
    if (temp > 80) return 'text-red-400';
    if (temp > 70) return 'text-yellow-400';
    return 'text-green-400';
  };

  const getRoomTempColor = (temp: number) => {
    if (temp > 35) return 'text-orange-400';
    if (temp > 30) return 'text-yellow-400';
    return 'text-blue-400';
  };

  const getHumidityColor = (humidity: number) => {
    if (humidity > 60) return 'text-blue-400';
    if (humidity < 40) return 'text-yellow-400';
    return 'text-green-400';
  };

  // Calculate expected temp threshold based on room conditions
  const expectedThreshold = data.data.room_temp_c > 32 ? 80 : 70;
  const tempDiff = data.data.motor_temp_c - expectedThreshold;

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-gray-600 transition-all">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-white">Context-Aware Motor</h3>
          <p className="text-sm text-gray-400">Environmental Adaptation</p>
        </div>
        <div className={`px-3 py-1 rounded-lg border text-xs font-medium ${getStateColor(data.state)}`}>
          {data.state.replace(/_/g, ' ').toUpperCase()}
        </div>
      </div>

      {/* Environmental Context */}
      <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-lg p-3 mb-4 border border-blue-500/20">
        <div className="text-xs text-gray-400 mb-2">🌡️ Environmental Context</div>
        <div className="grid grid-cols-3 gap-2">
          <div className="text-center">
            <div className="text-xs text-gray-400">Room Temp</div>
            <div className={`text-lg font-bold ${getRoomTempColor(data.data.room_temp_c)}`}>
              {data.data.room_temp_c.toFixed(1)}°C
            </div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-400">Humidity</div>
            <div className={`text-lg font-bold ${getHumidityColor(data.data.room_humidity_pct)}`}>
              {data.data.room_humidity_pct}%
            </div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-400">Shift</div>
            <div className="text-lg font-bold text-purple-400">
              {data.data.shift === 1 ? '☀️ Day' : '🌙 Night'}
            </div>
          </div>
        </div>
      </div>

      {/* Motor Status */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-gray-900/50 rounded-lg p-3">
          <div className="text-xs text-gray-400 mb-1">Motor Temp</div>
          <div className={`text-2xl font-bold ${getTempColor(data.data.motor_temp_c)}`}>
            {data.data.motor_temp_c.toFixed(1)}°C
          </div>
          <div className="text-xs mt-1">
            <span className={tempDiff > 0 ? 'text-red-400' : 'text-green-400'}>
              {tempDiff > 0 ? `+${tempDiff.toFixed(1)}°` : `${tempDiff.toFixed(1)}°`} from threshold
            </span>
          </div>
        </div>
        
        <div className="bg-gray-900/50 rounded-lg p-3">
          <div className="text-xs text-gray-400 mb-1">Current Draw</div>
          <div className="text-2xl font-bold text-purple-400">
            {data.data.current_a.toFixed(1)}A
          </div>
          <div className="text-xs mt-1 text-gray-400">
            Threshold: {expectedThreshold}°C
          </div>
        </div>
      </div>

      {/* Context Explanation */}
      <div className="bg-gray-900/30 rounded-lg p-3 border-l-4 border-purple-500 mb-3">
        <div className="text-xs text-gray-400 mb-1">Context Analysis</div>
        <div className="text-sm text-gray-200">
          {data.data.room_temp_c > 32 
            ? 'High ambient temperature detected - motor threshold raised to 80°C'
            : 'Normal ambient conditions - standard 70°C threshold applies'}
        </div>
      </div>

      {/* Recommendation */}
      <div className="bg-gray-900/30 rounded-lg p-3 border-l-4 border-blue-500">
        <div className="text-xs text-gray-400 mb-1">Recommendation</div>
        <div className="text-sm text-gray-200">{data.recommendation}</div>
      </div>

      {/* Confidence */}
      <div className="mt-3 flex items-center justify-between text-xs text-gray-400">
        <span>Confidence: {(data.confidence * 100).toFixed(0)}%</span>
        <span>{new Date(data.timestamp).toLocaleTimeString()}</span>
      </div>
    </div>
  );
};

export default ContextualMotorCard;
