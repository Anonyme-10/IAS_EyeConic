import React from 'react';

interface Alert {
  id: string;
  timestamp: string;
  scenario: string;
  state: string;
  severity: string;
  confidence: number;
  recommendation: string;
}

interface Props {
  alerts: Alert[];
}

const AlertFeed: React.FC<Props> = ({ alerts }) => {
  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return '🚨';
      case 'warning': return '⚠️';
      default: return 'ℹ️';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'border-l-red-500 bg-red-500/10';
      case 'warning': return 'border-l-yellow-500 bg-yellow-500/10';
      default: return 'border-l-blue-500 bg-blue-500/10';
    }
  };

  const getScenarioLabel = (scenario: string) => {
    const labels: Record<string, string> = {
      'conveyor_motor': 'Conveyor Motor',
      'pump_health': 'Pump Health',
      'contextual_motor': 'Motor (Contextual)',
      'fall_detection': 'Fall Detection',
      'crowding_detection': 'Crowding'
    };
    return labels[scenario] || scenario;
  };

  return (
    <div className="bg-eyeconic-dark/50 backdrop-blur-sm border border-eyeconic-primary/30 rounded-xl p-6 h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-white">📋 Alert Feed</h3>
        <div className="bg-eyeconic-primary/20 border border-eyeconic-primary/30 px-3 py-1 rounded-full text-xs font-medium text-eyeconic-primary">
          {alerts.length} alerts
        </div>
      </div>

      <div className="space-y-3 max-h-[calc(100vh-200px)] overflow-y-auto pr-2 custom-scrollbar">
        {alerts.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <div className="text-4xl mb-2">✓</div>
            <div className="text-sm">No alerts - All systems normal</div>
          </div>
        ) : (
          alerts.map((alert) => (
            <div
              key={alert.id}
              className={`border-l-4 rounded-lg p-4 ${getSeverityColor(alert.severity)} transition-all hover:scale-[1.02]`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{getSeverityIcon(alert.severity)}</span>
                  <div>
                    <div className="font-semibold text-white text-sm">
                      {getScenarioLabel(alert.scenario)}
                    </div>
                    <div className="text-xs text-gray-400">
                      {new Date(alert.timestamp).toLocaleTimeString()}
                    </div>
                  </div>
                </div>
                <div className="text-xs text-gray-400">
                  {(alert.confidence * 100).toFixed(0)}%
                </div>
              </div>
              
              <div className="text-sm text-gray-300 mb-2">
                Status: <span className="font-medium">{alert.state.replace('_', ' ')}</span>
              </div>
              
              <div className="text-xs text-gray-400 bg-eyeconic-dark/50 rounded p-2">
                {alert.recommendation}
              </div>
            </div>
          ))
        )}
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.2);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0, 255, 136, 0.3);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 255, 136, 0.5);
        }
      `}</style>
    </div>
  );
};

export default AlertFeed;
