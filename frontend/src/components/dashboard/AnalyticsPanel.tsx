import React, { useState, useEffect } from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    AreaChart,
    Area,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
} from 'recharts';

interface ConveyorMotorData {
  timestamp: string;
  data: {
    motor_temp_c: number;
    vibration_rms: number;
    current_a: number;
  };
  state: string;
}

interface PumpData {
  timestamp: string;
  data: {
    vib_x_rms: number;
    vib_y_rms: number;
    vib_z_rms: number;
    pump_temp_c: number;
  };
  state: string;
}

interface Alert {
  id: string;
  timestamp: string;
  scenario: string;
  severity: string;
}

interface Props {
  conveyorMotor: ConveyorMotorData | null;
  pump: PumpData | null;
  alerts: Alert[];
}

interface HistoryPoint {
  time: string;
  motorTemp: number;
  pumpTemp: number;
  vibration: number;
}

const COLORS = {
  normal: '#22c55e',
  warning: '#eab308',
  critical: '#ef4444',
};

const AnalyticsPanel: React.FC<Props> = ({ conveyorMotor, pump, alerts }) => {
  const [history, setHistory] = useState<HistoryPoint[]>([]);
  const [activeChart, setActiveChart] = useState<'temperature' | 'alerts'>('temperature');

  // Accumulate historical data
  useEffect(() => {
    if (conveyorMotor && pump) {
      const newPoint: HistoryPoint = {
        time: new Date().toLocaleTimeString('en-US', { 
          hour12: false, 
          hour: '2-digit', 
          minute: '2-digit',
          second: '2-digit'
        }),
        motorTemp: conveyorMotor.data.motor_temp_c,
        pumpTemp: pump.data.pump_temp_c,
        vibration: conveyorMotor.data.vibration_rms * 100, // Scale for visibility
      };

      setHistory(prev => {
        const updated = [...prev, newPoint];
        // Keep last 20 data points
        return updated.slice(-20);
      });
    }
  }, [conveyorMotor, pump]);

  // Calculate alert statistics
  const alertStats = React.useMemo(() => {
    const stats = {
      critical: 0,
      warning: 0,
      normal: 0,
    };

    alerts.forEach(alert => {
      if (alert.severity === 'critical') stats.critical++;
      else if (alert.severity === 'warning') stats.warning++;
      else stats.normal++;
    });

    return [
      { name: 'Critical', value: stats.critical, color: COLORS.critical },
      { name: 'Warning', value: stats.warning, color: COLORS.warning },
      { name: 'Normal', value: stats.normal, color: COLORS.normal },
    ].filter(s => s.value > 0);
  }, [alerts]);

  // Calculate alerts by scenario
  const alertsByScenario = React.useMemo(() => {
    const byScenario: Record<string, number> = {};
    
    alerts.forEach(alert => {
      const scenario = alert.scenario.replace('_', ' ');
      byScenario[scenario] = (byScenario[scenario] || 0) + 1;
    });

    return Object.entries(byScenario).map(([name, count]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      count,
    }));
  }, [alerts]);

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6">
      {/* Header with tabs */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-white">📊 Analytics</h3>
        <div className="flex gap-2">
          <button
            onClick={() => setActiveChart('temperature')}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
              activeChart === 'temperature'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            Temperature
          </button>
          <button
            onClick={() => setActiveChart('alerts')}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
              activeChart === 'alerts'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            Alerts
          </button>
        </div>
      </div>

      {activeChart === 'temperature' ? (
        <div className="space-y-6">
          {/* Temperature Trend */}
          <div>
            <h4 className="text-sm font-medium text-gray-400 mb-3">Temperature Trends (°C)</h4>
            {history.length > 1 ? (
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={history}>
                  <defs>
                    <linearGradient id="motorTempGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="pumpTempGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis 
                    dataKey="time" 
                    stroke="#9ca3af" 
                    fontSize={10}
                    tickLine={false}
                  />
                  <YAxis 
                    stroke="#9ca3af" 
                    fontSize={10}
                    tickLine={false}
                    domain={['auto', 'auto']}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1f2937', 
                      border: '1px solid #374151',
                      borderRadius: '8px',
                    }}
                    labelStyle={{ color: '#9ca3af' }}
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="motorTemp"
                    name="Motor Temp"
                    stroke="#ef4444"
                    fill="url(#motorTempGrad)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="pumpTemp"
                    name="Pump Temp"
                    stroke="#f97316"
                    fill="url(#pumpTempGrad)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[200px] flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <div className="text-2xl mb-2">📈</div>
                  <div className="text-sm">Collecting data...</div>
                </div>
              </div>
            )}
          </div>

          {/* Vibration Chart */}
          <div>
            <h4 className="text-sm font-medium text-gray-400 mb-3">Vibration Level</h4>
            {history.length > 1 ? (
              <ResponsiveContainer width="100%" height={120}>
                <LineChart data={history}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis 
                    dataKey="time" 
                    stroke="#9ca3af" 
                    fontSize={10}
                    tickLine={false}
                  />
                  <YAxis 
                    stroke="#9ca3af" 
                    fontSize={10}
                    tickLine={false}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1f2937', 
                      border: '1px solid #374151',
                      borderRadius: '8px',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="vibration"
                    name="Vibration (×100)"
                    stroke="#8b5cf6"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[120px] flex items-center justify-center text-gray-500">
                <span className="text-sm">Waiting for vibration data...</span>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Alert Severity Distribution */}
          <div>
            <h4 className="text-sm font-medium text-gray-400 mb-3">Alert Severity</h4>
            {alertStats.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={alertStats}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}`}
                    labelLine={false}
                  >
                    {alertStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1f2937', 
                      border: '1px solid #374151',
                      borderRadius: '8px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[200px] flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <div className="text-2xl mb-2">✓</div>
                  <div className="text-sm">No alerts recorded</div>
                </div>
              </div>
            )}
          </div>

          {/* Alerts by Scenario */}
          <div>
            <h4 className="text-sm font-medium text-gray-400 mb-3">Alerts by Scenario</h4>
            {alertsByScenario.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={alertsByScenario} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis type="number" stroke="#9ca3af" fontSize={10} />
                  <YAxis 
                    type="category" 
                    dataKey="name" 
                    stroke="#9ca3af" 
                    fontSize={10}
                    width={80}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1f2937', 
                      border: '1px solid #374151',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar 
                    dataKey="count" 
                    fill="#3b82f6" 
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[200px] flex items-center justify-center text-gray-500">
                <span className="text-sm">No scenario data</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-4 gap-3 mt-6">
        <div className="bg-gray-900/50 rounded-lg p-3 text-center">
          <div className="text-xs text-gray-400">Total Alerts</div>
          <div className="text-xl font-bold text-white">{alerts.length}</div>
        </div>
        <div className="bg-gray-900/50 rounded-lg p-3 text-center">
          <div className="text-xs text-gray-400">Critical</div>
          <div className="text-xl font-bold text-red-400">
            {alerts.filter(a => a.severity === 'critical').length}
          </div>
        </div>
        <div className="bg-gray-900/50 rounded-lg p-3 text-center">
          <div className="text-xs text-gray-400">Avg Motor Temp</div>
          <div className="text-xl font-bold text-orange-400">
            {history.length > 0 
              ? (history.reduce((sum, h) => sum + h.motorTemp, 0) / history.length).toFixed(1)
              : '--'}°C
          </div>
        </div>
        <div className="bg-gray-900/50 rounded-lg p-3 text-center">
          <div className="text-xs text-gray-400">Data Points</div>
          <div className="text-xl font-bold text-blue-400">{history.length}</div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPanel;
