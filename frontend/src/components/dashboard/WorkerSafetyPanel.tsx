import React from 'react';

interface FallDetectionData {
  timestamp: string;
  workerId: string;
  zone: string;
  data: {
    torso_angle_deg: number;
    body_height_rel: number;
    vertical_speed: number;
    time_in_low_posture_s: number;
    in_danger_zone: number;
  };
  state: string;
  severity: string;
  recommendation: string;
}

interface CrowdingData {
  timestamp: string;
  zone: string;
  data: {
    people_in_zone: number;
    avg_distance_m: number;
    time_over_limit_s: number;
    line_speed_pct: number;
    near_conveyor_ratio: number;
  };
  state: string;
  severity: string;
  recommendation: string;
}

interface Props {
  fallDetection: FallDetectionData | null;
  crowding: CrowdingData | null;
}

const WorkerSafetyPanel: React.FC<Props> = ({ fallDetection, crowding }) => {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'normal': return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'warning': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'critical': return 'bg-red-500/20 text-red-400 border-red-500/50';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  return (
    <div className="bg-eyeconic-dark/50 backdrop-blur-sm border border-eyeconic-primary/30 rounded-xl p-6">
      <h3 className="text-xl font-semibold text-white mb-4">👷 Worker Safety</h3>
      
      <div className="grid grid-cols-1 gap-6">
        {/* Fall Detection near Decanter / Press */}
        <div className="bg-eyeconic-dark/80 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-white">Fall Detection near Decanter / Press</h4>
            {fallDetection && (
              <div className={`px-2 py-1 rounded text-xs font-medium ${getSeverityColor(fallDetection.severity)}`}>
                {fallDetection.state.replace('_', ' ').toUpperCase()}
              </div>
            )}
          </div>
          
          {fallDetection ? (
            <>
              <div className="space-y-2 mb-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Worker ID:</span>
                  <span className="text-white font-medium">{fallDetection.workerId}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Zone:</span>
                  <span className="text-white">{fallDetection.zone}</span>
                </div>
              </div>
              
              {fallDetection.state !== 'normal_movement' && (
                <div className="bg-red-500/10 border border-red-500/30 rounded p-2 text-xs text-red-300">
                  🚨 {fallDetection.recommendation}
                </div>
              )}
            </>
          ) : (
            <div className="text-gray-500 text-sm">Waiting for data...</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WorkerSafetyPanel;
