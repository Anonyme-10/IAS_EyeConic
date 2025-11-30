import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF, Box, Cylinder } from '@react-three/drei';
import * as THREE from 'three';
import './ModelViewer.css';
import websocketService, { type MachineFailureEvent } from '../services/websocketService';
import AlertArrow from './AlertArrow';
import AlertPanel from './AlertPanel';

interface SceneProps {
  currentEvent: MachineFailureEvent | null;
  onZoomComplete: () => void;
}

// Industry GLB Model Loader
function IndustryModel({ currentEvent, onZoomComplete }: SceneProps) {
  const gltf = useGLTF('/src/assets/industry.glb', true); // true = use Draco compression if available
  const { scene } = gltf;
  const { camera, controls } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const isZooming = useRef(false);
  const isUserInteracting = useRef(false);
  const targetPosition = useRef(new THREE.Vector3());
  const targetLookAt = useRef(new THREE.Vector3());
  const zoomProgress = useRef(0);

  // Center and scale the model on mount
  useEffect(() => {
    if (scene && groupRef.current) {
      // Clear previous content
      groupRef.current.clear();
      
      // Clone the scene to avoid caching issues
      const clonedScene = scene.clone(true);
      
      // Calculate bounding box
      const box = new THREE.Box3().setFromObject(clonedScene);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      
      // Center the model
      clonedScene.position.set(-center.x, -box.min.y, -center.z);
      
      // Scale to fit nicely in viewport
      const maxDim = Math.max(size.x, size.y, size.z);
      const scale = 8 / maxDim;
      clonedScene.scale.setScalar(scale);
      
      // Fix materials and enable shadows - preserve original materials
      clonedScene.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.castShadow = true;
          child.receiveShadow = true;
          child.frustumCulled = false; // Prevent culling issues
          
          // Ensure proper material rendering without modifying too much
          if (child.material) {
            const materials = Array.isArray(child.material) ? child.material : [child.material];
            materials.forEach((mat) => {
              // Keep original materials but ensure visibility
              mat.side = THREE.FrontSide;
              mat.needsUpdate = true;
            });
          }
          
          // Ensure geometry is properly set up
          if (child.geometry) {
            if (!child.geometry.attributes.normal) {
              child.geometry.computeVertexNormals();
            }
          }
        }
      });
      
      groupRef.current.add(clonedScene);
    }
  }, [scene]);

  // Auto-rotation when user is not interacting
  useFrame((_, delta) => {
    if (groupRef.current && !isUserInteracting.current && !isZooming.current) {
      groupRef.current.rotation.y += delta * 0.3;
    }
    
    // Handle zoom animation
    if (isZooming.current && controls) {
      zoomProgress.current += delta * 0.8;
      
      if (zoomProgress.current >= 1) {
        zoomProgress.current = 1;
        isZooming.current = false;
        (controls as any).enabled = true;
        onZoomComplete();
      }
      
      const t = 1 - Math.pow(1 - zoomProgress.current, 3);
      camera.position.lerp(targetPosition.current, t);
      (controls as any).target.lerp(targetLookAt.current, t);
      (controls as any).update();
    }
  });

  // Detect user interaction
  useEffect(() => {
    const handleInteractionStart = () => {
      isUserInteracting.current = true;
    };

    if (controls) {
      (controls as any).addEventListener('start', handleInteractionStart);
    }

    return () => {
      if (controls) {
        (controls as any).removeEventListener('start', handleInteractionStart);
      }
    };
  }, [controls]);

  // Handle camera zoom animation when event arrives
  useEffect(() => {
    if (currentEvent && currentEvent.zoomTarget) {
      const { x, y, z } = currentEvent.zoomTarget;
      
      const offset = new THREE.Vector3(2, 1.5, 2);
      targetPosition.current.set(x + offset.x, y + offset.y, z + offset.z);
      targetLookAt.current.set(x, y, z);
      
      isZooming.current = true;
      zoomProgress.current = 0;
      
      if (controls) {
        (controls as any).enabled = false;
      }
    }
  }, [currentEvent, controls]);

  return <group ref={groupRef} />;
}

// Preload the model
useGLTF.preload('/src/assets/industry.glb');

// Placeholder factory scene when no GLB model is available
function PlaceholderScene({ currentEvent, onZoomComplete }: SceneProps) {
  const { camera, controls } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const isZooming = useRef(false);
  const targetPosition = useRef(new THREE.Vector3());
  const targetLookAt = useRef(new THREE.Vector3());
  const zoomProgress = useRef(0);

  // Handle camera zoom animation when event arrives
  useEffect(() => {
    if (currentEvent && currentEvent.zoomTarget) {
      const { x, y, z } = currentEvent.zoomTarget;
      
      const offset = new THREE.Vector3(2, 1.5, 2);
      targetPosition.current.set(x + offset.x, y + offset.y, z + offset.z);
      targetLookAt.current.set(x, y, z);
      
      isZooming.current = true;
      zoomProgress.current = 0;
      
      if (controls) {
        (controls as any).enabled = false;
      }
    }
  }, [currentEvent, controls]);

  // Smooth camera animation
  useFrame((_, delta) => {
    if (isZooming.current && controls) {
      zoomProgress.current += delta * 0.8;
      
      if (zoomProgress.current >= 1) {
        zoomProgress.current = 1;
        isZooming.current = false;
        (controls as any).enabled = true;
        onZoomComplete();
      }
      
      const t = 1 - Math.pow(1 - zoomProgress.current, 3);
      camera.position.lerp(targetPosition.current, t);
      (controls as any).target.lerp(targetLookAt.current, t);
      (controls as any).update();
    }
  });
  
  return (
    <group ref={groupRef}>
      {/* Factory Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#2a2a2a" />
      </mesh>

      {/* Machine 1 - Conveyor */}
      <group position={[-4, 0, 0]}>
        <Box args={[3, 0.3, 1]} position={[0, 0.5, 0]}>
          <meshStandardMaterial color="#4a5568" metalness={0.6} />
        </Box>
        <Cylinder args={[0.3, 0.3, 0.5, 16]} position={[-1.2, 0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
          <meshStandardMaterial color="#22c55e" metalness={0.7} emissive="#22c55e" emissiveIntensity={0.2} />
        </Cylinder>
        <Box args={[0.1, 0.5, 0.1]} position={[-1, 0.25, 0.4]}>
          <meshStandardMaterial color="#374151" />
        </Box>
        <Box args={[0.1, 0.5, 0.1]} position={[1, 0.25, 0.4]}>
          <meshStandardMaterial color="#374151" />
        </Box>
      </group>

      {/* Machine 2 - Pump */}
      <group position={[4, 0, 0]}>
        <Box args={[1.5, 0.3, 1.5]} position={[0, 0.15, 0]}>
          <meshStandardMaterial color="#4a5568" metalness={0.5} />
        </Box>
        <Cylinder args={[0.5, 0.5, 1, 32]} position={[0, 0.8, 0]}>
          <meshStandardMaterial color="#3b82f6" metalness={0.7} emissive="#3b82f6" emissiveIntensity={0.1} />
        </Cylinder>
        <Cylinder args={[0.1, 0.1, 0.8, 16]} position={[-0.5, 0.7, 0]} rotation={[0, 0, Math.PI / 2]}>
          <meshStandardMaterial color="#6b7280" metalness={0.6} />
        </Cylinder>
      </group>

      {/* Machine 3 - Press */}
      <group position={[0, 0, -4]}>
        <Box args={[2, 2, 1.5]} position={[0, 1, 0]}>
          <meshStandardMaterial color="#374151" metalness={0.4} />
        </Box>
        <Cylinder args={[0.2, 0.2, 1.5, 16]} position={[0, 2.5, 0]}>
          <meshStandardMaterial color="#f59e0b" metalness={0.8} emissive="#f59e0b" emissiveIntensity={0.1} />
        </Cylinder>
      </group>

      {/* Control Panel */}
      <group position={[0, 0, 4]}>
        <Box args={[1, 1.5, 0.3]} position={[0, 0.75, 0]}>
          <meshStandardMaterial color="#1f2937" />
        </Box>
        <Box args={[0.8, 0.6, 0.05]} position={[0, 1, 0.18]}>
          <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.3} />
        </Box>
      </group>

      {/* Alert Arrow if event exists */}
      {currentEvent && currentEvent.zoomTarget && (
        <AlertArrow 
          position={[
            currentEvent.zoomTarget.x,
            currentEvent.zoomTarget.y + 2,
            currentEvent.zoomTarget.z
          ]}
          severity={currentEvent.severity}
          visible={true}
        />
      )}
    </group>
  );
}

const ModelViewer: React.FC = () => {
  const [currentEvent, setCurrentEvent] = useState<MachineFailureEvent | null>(null);
  const [showPanel, setShowPanel] = useState(false);

  useEffect(() => {
    // Connect to WebSocket
    websocketService.connect();

    // Listen for machine failure events
    websocketService.onMachineUpdate((event) => {
      console.log('Received machine failure event:', event);
      setCurrentEvent(event);
      setShowPanel(true);
    });

    // Cleanup on unmount
    return () => {
      websocketService.disconnect();
    };
  }, []);

  const handleZoomComplete = () => {
    console.log('Zoom animation complete');
  };

  const handleClosePanel = () => {
    setShowPanel(false);
    // Optionally reset after some time
    setTimeout(() => {
      setCurrentEvent(null);
    }, 500);
  };

  return (
    <div className="model-viewer">
      <Canvas camera={{ position: [14, 11, 14], fov: 42 }} shadows>
        {/* Enhanced lighting for better color visibility */}
        <ambientLight intensity={0.8} />
        <directionalLight 
          position={[10, 10, 5]} 
          intensity={1.5} 
          castShadow 
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <directionalLight position={[-10, 5, -5]} intensity={0.7} />
        <directionalLight position={[0, 10, 0]} intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={0.7} color="#ffffff" />
        <hemisphereLight args={['#ffffff', '#444444', 0.6]} />
        
        <Suspense fallback={null}>
          <IndustryModel currentEvent={currentEvent} onZoomComplete={handleZoomComplete} />
        </Suspense>
        <OrbitControls 
          enablePan={true} 
          enableZoom={true}
          enableRotate={true}
          maxPolarAngle={Math.PI / 2.1}
          target={[0, 3, 0]}
          autoRotate={false}
        />
        <fog attach="fog" args={['#111827', 20, 50]} />
      </Canvas>
      
      {showPanel && currentEvent && (
        <>
          <svg className="connection-arrow" width="100%" height="100%" style={{
            position: 'absolute',
            top: 0,
            left: 0,
            pointerEvents: 'none',
            zIndex: 50
          }}>
            <defs>
              <marker
                id="arrowhead"
                markerWidth="10"
                markerHeight="10"
                refX="9"
                refY="3"
                orient="auto"
              >
                <polygon
                  points="0 0, 10 3, 0 6"
                  fill={currentEvent.severity === 'critical' ? '#ff3232' : 
                        currentEvent.severity === 'high' ? '#ff9632' : '#ffc832'}
                />
              </marker>
            </defs>
            <line
              x1="50%"
              y1="50%"
              x2="calc(100% - 400px)"
              y2="50%"
              stroke={currentEvent.severity === 'critical' ? '#ff3232' : 
                      currentEvent.severity === 'high' ? '#ff9632' : '#ffc832'}
              strokeWidth="3"
              strokeDasharray="8,4"
              markerEnd="url(#arrowhead)"
              opacity="0.8"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="0"
                to="24"
                dur="1s"
                repeatCount="indefinite"
              />
            </line>
          </svg>
          <AlertPanel event={currentEvent} onClose={handleClosePanel} />
        </>
      )}
    </div>
  );
};

export default ModelViewer;
