import React, { useState, useEffect, useRef } from 'react';
import { useOliveMillSocket } from '../hooks/useOliveMillSocket';
import { logoutUser } from '../services/auth';
import ConveyorMotorCard from '../components/dashboard/ConveyorMotorCard';
import PumpHealthCard from '../components/dashboard/PumpHealthCard';
import ContextualMotorCard from '../components/dashboard/ContextualMotorCard';
import WorkerSafetyPanel from '../components/dashboard/WorkerSafetyPanel';
import AlertFeed from '../components/dashboard/AlertFeed';
import AnalyticsPanel from '../components/dashboard/AnalyticsPanel';
import SystemOverview from '../components/dashboard/SystemOverview';
import Factory3DScene from '../components/dashboard/Factory3DScene';

type ViewMode = 'dashboard' | '3d' | 'analytics';

const OliveMillDashboard: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('dashboard');
  const [username, setUsername] = useState<string>('');
  const hasRedirected = useRef(false);
  const {
    conveyorMotor,
    pump,
    contextualMotor,
    fallDetection,
    crowding,
    alerts,
    isConnected,
    error
  } = useOliveMillSocket();

  // Check authentication by validating with backend
  useEffect(() => {
    if (hasRedirected.current) return;
    
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('eyeconic_access_token');
        const headers: HeadersInit = {
          'Content-Type': 'application/json',
        };
        
        // Include token in Authorization header if it exists
        if (token) {
          headers['Authorization'] = `Bearer ${token}`;
        }
        
        const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/auth/me`, {
          credentials: 'include', // Send httpOnly cookies
          headers,
        });
        
        if (!response.ok) {
          // Not authenticated, redirect to signin
          hasRedirected.current = true;
          sessionStorage.setItem('auth_check_failed', 'true');
          window.location.href = '/auth/signin';
        } else {
          // Get user data
          const data = await response.json();
          if (data.success && data.user) {
            setUsername(data.user.username || data.user.email.split('@')[0]);
          }
        }
      } catch (error) {
        // Network error or not authenticated
        hasRedirected.current = true;
        sessionStorage.setItem('auth_check_failed', 'true');
        window.location.href = '/auth/signin';
      }
    };
    
    checkAuth();
  }, []);

  const handleLogout = async () => {
    await logoutUser();
    window.location.href = '/';
  };

  const handleLogoClick = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-[#050f0d] text-white">
      {/* Navigation Header - Matching Landing Page Style */}
      <header className="sticky top-0 z-50 backdrop-blur-lg bg-black/60 border-b border-[#00ff88]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 sm:gap-4 cursor-pointer relative" onClick={handleLogoClick}>
              {/* Green glow effect behind logo */}
              <div className="w-[42px] h-[42px] sm:w-[52px] sm:h-[52px] rounded-full" style={{
                background: 'radial-gradient(circle, rgba(0,255,136,0.9), rgba(0,255,136,0.1))',
                boxShadow: '0 0 18px rgba(0,255,136,0.6), 0 0 42px rgba(0,255,136,0.25)',
                animation: 'pulse 4s infinite ease-in-out'
              }}></div>
              {/* Logo */}
              <img 
                src="/src/assets/logo.png" 
                alt="EyeConic Logo" 
                className="absolute left-[5px] sm:left-[7px] w-8 h-8 sm:w-[38px] sm:h-[38px] object-contain"
                style={{ 
                  filter: 'contrast(1.1) brightness(1.05)',
                  WebkitBackfaceVisibility: 'hidden',
                  backfaceVisibility: 'hidden',
                  transform: 'translateZ(0)'
                }}
              />
              <div>
                <h1 className="text-lg sm:text-xl font-bold">
                  <span className="text-white">Eye</span>
                  <span className="text-[#00ff88]">Conic</span>
                </h1>
                <span className="text-[10px] sm:text-xs text-gray-400 hidden sm:inline">
                  Olive Mill Dashboard
                </span>
              </div>
            </div>
            
            {/* View Mode Tabs */}
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex bg-[#0a1f1a] rounded-lg p-1 border border-[#00ff88]/20">
                <button
                  onClick={() => setViewMode('dashboard')}
                  className={`px-2 sm:px-4 py-1.5 sm:py-2 rounded-md text-xs sm:text-sm font-medium transition-all ${
                    viewMode === 'dashboard'
                      ? 'bg-[#00ff88] text-black shadow-[0_0_15px_rgba(0,255,136,0.4)]'
                      : 'text-gray-400 hover:text-white hover:bg-[#00ff88]/10'
                  }`}
                >
                  <span className="hidden sm:inline">📊 </span>Dashboard
                </button>
                <button
                  onClick={() => setViewMode('3d')}
                  className={`px-2 sm:px-4 py-1.5 sm:py-2 rounded-md text-xs sm:text-sm font-medium transition-all ${
                    viewMode === '3d'
                      ? 'bg-[#00ff88] text-black shadow-[0_0_15px_rgba(0,255,136,0.4)]'
                      : 'text-gray-400 hover:text-white hover:bg-[#00ff88]/10'
                  }`}
                >
                  <span className="hidden sm:inline">🏭 </span>3D
                </button>
                <button
                  onClick={() => setViewMode('analytics')}
                  className={`px-2 sm:px-4 py-1.5 sm:py-2 rounded-md text-xs sm:text-sm font-medium transition-all ${
                    viewMode === 'analytics'
                      ? 'bg-[#00ff88] text-black shadow-[0_0_15px_rgba(0,255,136,0.4)]'
                      : 'text-gray-400 hover:text-white hover:bg-[#00ff88]/10'
                  }`}
                >
                  <span className="hidden sm:inline">📈 </span>Analytics
                </button>
              </div>
              
              {/* Connection Status */}
              <div className={`hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg border ${
                isConnected 
                  ? 'bg-[#00ff88]/10 border-[#00ff88]/30 text-[#00ff88]' 
                  : 'bg-red-500/10 border-red-500/30 text-red-400'
              }`}>
                <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-[#00ff88]' : 'bg-red-400'} animate-pulse`} />
                <span className="text-xs font-medium">
                  {isConnected ? 'Live' : 'Offline'}
                </span>
              </div>

              {/* User Info & Logout */}
              {username && (
                <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-[#0a1f1a] border border-[#00ff88]/20 rounded-lg">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#00ff88] to-[#00cc6a] flex items-center justify-center text-black text-xs font-bold">
                    {username.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm text-gray-300">{username}</span>
                </div>
              )}
              
              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-gray-400 hover:text-white border border-gray-600 hover:border-[#00ff88]/50 rounded-lg transition-all"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
        {error && (
          <div className="mb-4 sm:mb-6 bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-red-400 text-sm">
            ⚠️ {error}
          </div>
        )}

        {/* Dashboard View */}
        {viewMode === 'dashboard' && (
          <div className="space-y-4 sm:space-y-6">
            {/* Top Row - Overview + 3D Scene */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="lg:col-span-1">
                <SystemOverview
                  conveyorMotor={conveyorMotor}
                  pump={pump}
                  fallDetection={fallDetection}
                  crowding={crowding}
                  alerts={alerts}
                  isConnected={isConnected}
                />
              </div>
              <div className="lg:col-span-3">
                <Factory3DScene
                  conveyorMotor={conveyorMotor}
                  pump={pump}
                  fallDetection={fallDetection}
                  crowding={crowding}
                />
              </div>
            </div>

            {/* Middle Row - Machine Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              <ConveyorMotorCard data={conveyorMotor} />
              <PumpHealthCard data={pump} />
              <ContextualMotorCard data={contextualMotor} />
            </div>

            {/* Bottom Row - Safety + Alerts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
              <div className="lg:col-span-2">
                <WorkerSafetyPanel 
                  fallDetection={fallDetection}
                  crowding={crowding}
                />
              </div>
              <div className="lg:col-span-1">
                <AlertFeed alerts={alerts} />
              </div>
            </div>
          </div>
        )}

        {/* 3D View */}
        {viewMode === '3d' && (
          <div className="space-y-4 sm:space-y-6">
            <div className="h-[400px] sm:h-[500px] lg:h-[600px] rounded-xl overflow-hidden border border-[#00ff88]/20">
              <Factory3DScene
                conveyorMotor={conveyorMotor}
                pump={pump}
                fallDetection={fallDetection}
                crowding={crowding}
              />
            </div>
            
            {/* Quick status cards below 3D view */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              <div className="bg-[#0a1f1a]/80 backdrop-blur-sm rounded-xl p-3 sm:p-4 border border-[#00ff88]/20">
                <div className="text-xs sm:text-sm text-gray-400">Conveyor Motor</div>
                <div className={`text-base sm:text-lg font-bold ${
                  conveyorMotor?.state === 'normal' ? 'text-[#00ff88]' :
                  conveyorMotor?.state === 'stress_risk' ? 'text-yellow-400' : 'text-red-400'
                }`}>
                  {conveyorMotor?.state?.replace('_', ' ').toUpperCase() || 'OFFLINE'}
                </div>
              </div>
              <div className="bg-[#0a1f1a]/80 backdrop-blur-sm rounded-xl p-3 sm:p-4 border border-[#00ff88]/20">
                <div className="text-xs sm:text-sm text-gray-400">Transfer Pump</div>
                <div className={`text-base sm:text-lg font-bold ${
                  pump?.state === 'healthy' ? 'text-[#00ff88]' :
                  pump?.state === 'alignment_risk' ? 'text-yellow-400' : 'text-red-400'
                }`}>
                  {pump?.state?.replace('_', ' ').toUpperCase() || 'OFFLINE'}
                </div>
              </div>
              <div className="bg-[#0a1f1a]/80 backdrop-blur-sm rounded-xl p-3 sm:p-4 border border-[#00ff88]/20">
                <div className="text-xs sm:text-sm text-gray-400">Worker Safety</div>
                <div className={`text-base sm:text-lg font-bold ${
                  fallDetection?.state === 'normal_movement' ? 'text-[#00ff88]' : 'text-red-400'
                }`}>
                  {fallDetection?.state === 'fall' ? '⚠️ FALL!' : 'SAFE'}
                </div>
              </div>
              <div className="bg-[#0a1f1a]/80 backdrop-blur-sm rounded-xl p-3 sm:p-4 border border-[#00ff88]/20">
                <div className="text-xs sm:text-sm text-gray-400">Bottling Zone</div>
                <div className={`text-base sm:text-lg font-bold ${
                  crowding?.state === 'safe' ? 'text-[#00ff88]' :
                  crowding?.state === 'crowding_risk' ? 'text-yellow-400' : 'text-red-400'
                }`}>
                  {crowding?.data?.people_in_zone || 0} workers
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Analytics View */}
        {viewMode === 'analytics' && (
          <div className="space-y-4 sm:space-y-6">
            {/* AI Analytics Models Section */}
            <div className="bg-[#0a1f1a]/60 backdrop-blur-sm rounded-xl p-6 border border-[#00ff88]/20">
              <h3 className="text-xl font-bold mb-2 bg-gradient-to-r from-[#00ff88] to-[#33ffaa] bg-clip-text text-transparent">
                AI-Powered Analytics
              </h3>
              <p className="text-sm text-gray-400 mb-6">Advanced machine learning models driving proactive maintenance decisions.</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-[#0a1f1a]/80 backdrop-blur-sm rounded-xl p-4 border border-[#00ff88]/15 hover:border-[#00ff88]/40 transition-all">
                  <div className="h-1 bg-gradient-to-r from-[#00ff88] to-[#33ffaa] rounded mb-3"></div>
                  <h4 className="font-bold text-base mb-2">Context-Aware Motor Temperature Monitoring</h4>
                  <p className="text-sm text-gray-400 mb-3">Intelligent temperature tracking that adapts to operational context and ambient conditions to detect true overheating events.</p>
                  <div className="inline-block px-3 py-1 bg-[#00ff88]/20 text-[#00ff88] rounded-full text-xs font-semibold">96% Accuracy</div>
                </div>
                <div className="bg-[#0a1f1a]/80 backdrop-blur-sm rounded-xl p-4 border border-[#00ff88]/15 hover:border-[#00ff88]/40 transition-all">
                  <div className="h-1 bg-gradient-to-r from-[#00ff88] to-[#33ffaa] rounded mb-3"></div>
                  <h4 className="font-bold text-base mb-2">Overworked Conveyor Motor (Packaging Line)</h4>
                  <p className="text-sm text-gray-400 mb-3">Real-time analysis of motor load patterns and vibration signatures to identify stress conditions before mechanical failure.</p>
                  <div className="inline-block px-3 py-1 bg-[#00ff88]/20 text-[#00ff88] rounded-full text-xs font-semibold">94% Precision</div>
                </div>
                <div className="bg-[#0a1f1a]/80 backdrop-blur-sm rounded-xl p-4 border border-[#00ff88]/15 hover:border-[#00ff88]/40 transition-all">
                  <div className="h-1 bg-gradient-to-r from-[#00ff88] to-[#33ffaa] rounded mb-3"></div>
                  <h4 className="font-bold text-base mb-2">Fall Detection near Decanter / Press</h4>
                  <p className="text-sm text-gray-400 mb-3">Computer vision-based safety system detecting personnel falls in hazardous zones with instant alert generation.</p>
                  <div className="inline-block px-3 py-1 bg-[#00ff88]/20 text-[#00ff88] rounded-full text-xs font-semibold">&lt;2s Response</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
              <div className="lg:col-span-2">
                <AnalyticsPanel
                  conveyorMotor={conveyorMotor}
                  pump={pump}
                  alerts={alerts}
                />
              </div>
              <div className="lg:col-span-1">
                <AlertFeed alerts={alerts} />
              </div>
            </div>
            
            {/* Machine Status Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              <ConveyorMotorCard data={conveyorMotor} />
              <PumpHealthCard data={pump} />
              <ContextualMotorCard data={contextualMotor} />
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#00ff88]/10 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm text-gray-500 gap-2">
          <span>Eyeconic - Factory Digital Twin Dashboard</span>
          <span>Tunisia 🇹🇳 | Olive Mill Monitoring System</span>
        </div>
      </footer>
    </div>
  );
};

export default OliveMillDashboard;
