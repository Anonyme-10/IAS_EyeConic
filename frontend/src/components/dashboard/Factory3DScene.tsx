import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Box, Cylinder, Html, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

interface ConveyorMotorData {
  state: string;
  data: {
    motor_temp_c: number;
    belt_speed_pct: number;
  };
}

interface PumpData {
  state: string;
  data: {
    pump_temp_c: number;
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

interface Props {
  conveyorMotor: ConveyorMotorData | null;
  pump: PumpData | null;
  fallDetection: FallDetectionData | null;
  crowding: CrowdingData | null;
}

// Conveyor Belt Machine
function ConveyorBelt({ status, beltSpeed }: { status: string; beltSpeed: number }) {
  const beltRef = useRef<THREE.Mesh>(null);
  
  useFrame((_, delta) => {
    if (beltRef.current) {
      // Animate belt texture
      const material = beltRef.current.material as THREE.MeshStandardMaterial;
      if (material.map) {
        material.map.offset.x += delta * (beltSpeed / 100) * 0.5;
      }
    }
  });

  const getStatusColor = () => {
    switch (status) {
      case 'normal': return '#22c55e';
      case 'stress_risk': return '#eab308';
      case 'critical': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <group position={[-3, 0, 0]}>
      {/* Belt platform */}
      <Box args={[4, 0.2, 1]} position={[0, 0.5, 0]}>
        <meshStandardMaterial color="#4a5568" metalness={0.6} roughness={0.3} />
      </Box>
      
      {/* Belt surface */}
      <Box ref={beltRef} args={[3.8, 0.05, 0.9]} position={[0, 0.65, 0]}>
        <meshStandardMaterial color="#1a1a1a" />
      </Box>
      
      {/* Motor housing */}
      <Cylinder args={[0.3, 0.3, 0.6, 32]} position={[-1.7, 0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
        <meshStandardMaterial color={getStatusColor()} metalness={0.7} roughness={0.2} emissive={getStatusColor()} emissiveIntensity={status === 'critical' ? 0.5 : 0.1} />
      </Cylinder>
      
      {/* Support legs */}
      {[-1.5, 0, 1.5].map((x, i) => (
        <Box key={i} args={[0.15, 0.5, 0.15]} position={[x, 0.25, 0.4]}>
          <meshStandardMaterial color="#374151" />
        </Box>
      ))}
      {[-1.5, 0, 1.5].map((x, i) => (
        <Box key={`back-${i}`} args={[0.15, 0.5, 0.15]} position={[x, 0.25, -0.4]}>
          <meshStandardMaterial color="#374151" />
        </Box>
      ))}
      
      {/* Label */}
      <Html position={[0, 1.2, 0]} center>
        <div className="bg-gray-900/90 px-2 py-1 rounded text-xs text-white whitespace-nowrap">
          Conveyor Motor
          <span className={`ml-1 inline-block w-2 h-2 rounded-full ${
            status === 'normal' ? 'bg-green-400' : 
            status === 'stress_risk' ? 'bg-yellow-400' : 
            status === 'critical' ? 'bg-red-400 animate-pulse' : 'bg-gray-400'
          }`} />
        </div>
      </Html>
    </group>
  );
}

// Transfer Pump
function TransferPump({ status }: { status: string }) {
  const pumpRef = useRef<THREE.Mesh>(null);
  
  useFrame(() => {
    if (pumpRef.current && status !== 'critical') {
      pumpRef.current.rotation.y += 0.02;
    }
  });

  const getStatusColor = () => {
    switch (status) {
      case 'healthy': return '#22c55e';
      case 'alignment_risk': return '#eab308';
      case 'critical': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <group position={[3, 0, 0]}>
      {/* Pump base */}
      <Box args={[1.2, 0.3, 1.2]} position={[0, 0.15, 0]}>
        <meshStandardMaterial color="#4a5568" metalness={0.5} roughness={0.3} />
      </Box>
      
      {/* Pump body */}
      <Cylinder args={[0.4, 0.4, 0.8, 32]} position={[0, 0.7, 0]}>
        <meshStandardMaterial 
          color={getStatusColor()} 
          metalness={0.7} 
          roughness={0.2}
          emissive={getStatusColor()}
          emissiveIntensity={status === 'critical' ? 0.5 : 0.1}
        />
      </Cylinder>
      
      {/* Pump impeller (visible through top) */}
      <Cylinder ref={pumpRef} args={[0.25, 0.25, 0.1, 6]} position={[0, 1.15, 0]}>
        <meshStandardMaterial color="#1f2937" metalness={0.8} roughness={0.2} />
      </Cylinder>
      
      {/* Pipes */}
      <Cylinder args={[0.08, 0.08, 0.6, 16]} position={[-0.4, 0.6, 0]} rotation={[0, 0, Math.PI / 2]}>
        <meshStandardMaterial color="#6b7280" metalness={0.6} />
      </Cylinder>
      <Cylinder args={[0.08, 0.08, 0.6, 16]} position={[0.4, 0.6, 0]} rotation={[0, 0, Math.PI / 2]}>
        <meshStandardMaterial color="#6b7280" metalness={0.6} />
      </Cylinder>
      
      {/* Label */}
      <Html position={[0, 1.6, 0]} center>
        <div className="bg-gray-900/90 px-2 py-1 rounded text-xs text-white whitespace-nowrap">
          Transfer Pump
          <span className={`ml-1 inline-block w-2 h-2 rounded-full ${
            status === 'healthy' ? 'bg-green-400' : 
            status === 'alignment_risk' ? 'bg-yellow-400' : 
            status === 'critical' ? 'bg-red-400 animate-pulse' : 'bg-gray-400'
          }`} />
        </div>
      </Html>
    </group>
  );
}

// Worker figure
function Worker({ position, status }: { position: [number, number, number]; status: string }) {
  const workerRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (workerRef.current && status === 'normal_movement') {
      // Idle animation
      workerRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.02;
    }
  });

  const isFallen = status === 'fall';
  const rotation: [number, number, number] = isFallen ? [Math.PI / 2, 0, 0] : [0, 0, 0];
  const yPos = isFallen ? 0.15 : position[1];

  return (
    <group ref={workerRef} position={[position[0], yPos, position[2]]} rotation={rotation}>
      {/* Head */}
      <mesh position={[0, 0.9, 0]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color={isFallen ? '#ef4444' : '#fcd34d'} />
      </mesh>
      
      {/* Hard hat */}
      <mesh position={[0, 0.98, 0]}>
        <cylinderGeometry args={[0.14, 0.12, 0.08, 16]} />
        <meshStandardMaterial color={isFallen ? '#dc2626' : '#f59e0b'} />
      </mesh>
      
      {/* Body */}
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.15, 0.12, 0.5, 16]} />
        <meshStandardMaterial color={isFallen ? '#7f1d1d' : '#3b82f6'} />
      </mesh>
      
      {/* Legs */}
      <mesh position={[-0.08, 0.2, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.4, 8]} />
        <meshStandardMaterial color="#1e3a5f" />
      </mesh>
      <mesh position={[0.08, 0.2, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.4, 8]} />
        <meshStandardMaterial color="#1e3a5f" />
      </mesh>
      
      {/* Alert indicator for fallen worker */}
      {isFallen && (
        <Html position={[0, 0.5, 0]} center>
          <div className="bg-red-500 px-2 py-1 rounded text-xs text-white animate-pulse">
            ⚠️ FALL DETECTED
          </div>
        </Html>
      )}
    </group>
  );
}

// Bottling zone
function BottlingZone({ crowdingStatus, peopleCount }: { crowdingStatus: string; peopleCount: number }) {
  const getZoneColor = () => {
    switch (crowdingStatus) {
      case 'safe': return '#22c55e';
      case 'crowding_risk': return '#eab308';
      case 'critical': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <group position={[0, 0, 3]}>
      {/* Zone floor */}
      <Box args={[4, 0.05, 2]} position={[0, 0.025, 0]}>
        <meshStandardMaterial 
          color={getZoneColor()} 
          transparent 
          opacity={0.3}
        />
      </Box>
      
      {/* Zone border */}
      <Box args={[4.1, 0.1, 0.05]} position={[0, 0.05, 1]}>
        <meshStandardMaterial color={getZoneColor()} />
      </Box>
      <Box args={[4.1, 0.1, 0.05]} position={[0, 0.05, -1]}>
        <meshStandardMaterial color={getZoneColor()} />
      </Box>
      <Box args={[0.05, 0.1, 2]} position={[2, 0.05, 0]}>
        <meshStandardMaterial color={getZoneColor()} />
      </Box>
      <Box args={[0.05, 0.1, 2]} position={[-2, 0.05, 0]}>
        <meshStandardMaterial color={getZoneColor()} />
      </Box>
      
      {/* Bottling line */}
      <Box args={[3, 0.8, 0.4]} position={[0, 0.4, 0.5]}>
        <meshStandardMaterial color="#4a5568" metalness={0.5} roughness={0.4} />
      </Box>
      
      {/* Label */}
      <Html position={[0, 1.2, 0]} center>
        <div className="bg-gray-900/90 px-2 py-1 rounded text-xs text-white whitespace-nowrap">
          Bottling Zone ({peopleCount} workers)
          <span className={`ml-1 inline-block w-2 h-2 rounded-full ${
            crowdingStatus === 'safe' ? 'bg-green-400' : 
            crowdingStatus === 'crowding_risk' ? 'bg-yellow-400' : 
            crowdingStatus === 'critical' ? 'bg-red-400 animate-pulse' : 'bg-gray-400'
          }`} />
        </div>
      </Html>
    </group>
  );
}

// Factory floor
function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[20, 20]} />
      <meshStandardMaterial color="#1f2937" />
    </mesh>
  );
}

// Main 3D Scene
const Factory3DScene: React.FC<Props> = ({ conveyorMotor, pump, fallDetection, crowding }) => {
  const [showLabels, setShowLabels] = useState(true);

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-4 h-[400px] relative">
      {/* Header */}
      <div className="absolute top-4 left-4 z-10">
        <h3 className="text-lg font-semibold text-white mb-2">🏭 Factory 3D View</h3>
        <button
          onClick={() => setShowLabels(!showLabels)}
          className="px-2 py-1 bg-gray-700 hover:bg-gray-600 rounded text-xs text-gray-300"
        >
          {showLabels ? 'Hide Labels' : 'Show Labels'}
        </button>
      </div>

      {/* Legend */}
      <div className="absolute top-4 right-4 z-10 bg-gray-900/80 rounded-lg p-3">
        <div className="text-xs text-gray-400 mb-2">Status</div>
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400" />
            <span className="text-xs text-gray-300">Normal</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-yellow-400" />
            <span className="text-xs text-gray-300">Warning</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-400" />
            <span className="text-xs text-gray-300">Critical</span>
          </div>
        </div>
      </div>

      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[8, 6, 8]} fov={50} />
        <OrbitControls 
          enablePan={true} 
          enableZoom={true} 
          enableRotate={true}
          minDistance={5}
          maxDistance={20}
          maxPolarAngle={Math.PI / 2.1}
        />
        
        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight 
          position={[10, 10, 5]} 
          intensity={0.8} 
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <pointLight position={[-5, 5, -5]} intensity={0.3} color="#60a5fa" />
        
        {/* Factory floor */}
        <Floor />
        
        {/* Machines */}
        <ConveyorBelt 
          status={conveyorMotor?.state || 'normal'} 
          beltSpeed={conveyorMotor?.data?.belt_speed_pct || 0}
        />
        <TransferPump 
          status={pump?.state || 'healthy'}
        />
        
        {/* Workers */}
        <Worker 
          position={[0, 0, -2]} 
          status={fallDetection?.state || 'normal_movement'}
        />
        <Worker position={[1.5, 0, -1.5]} status="normal_movement" />
        <Worker position={[-1, 0, -2.5]} status="normal_movement" />
        
        {/* Bottling zone */}
        <BottlingZone 
          crowdingStatus={crowding?.state || 'safe'}
          peopleCount={crowding?.data?.people_in_zone || 0}
        />
        
        {/* Environment */}
        <fog attach="fog" args={['#111827', 10, 30]} />
      </Canvas>

      {/* Controls hint */}
      <div className="absolute bottom-4 left-4 text-xs text-gray-500">
        Drag to rotate • Scroll to zoom • Shift+drag to pan
      </div>
    </div>
  );
};

export default Factory3DScene;
