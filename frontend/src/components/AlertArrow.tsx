import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface AlertArrowProps {
  position: [number, number, number];
  visible: boolean;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

const AlertArrow: React.FC<AlertArrowProps> = ({ position, visible, severity }) => {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  const opacity = useRef(0);

  // Color based on severity
  const getSeverityColor = () => {
    switch (severity) {
      case 'critical': return '#ff0000';
      case 'high': return '#ff6b00';
      case 'medium': return '#ffaa00';
      case 'low': return '#ffff00';
      default: return '#ffaa00';
    }
  };

  // Fade in/out animation
  useEffect(() => {
    if (visible) {
      opacity.current = 0;
    }
  }, [visible]);

  useFrame((state, delta) => {
    if (!groupRef.current || !materialRef.current) return;

    if (visible) {
      // Fade in
      if (opacity.current < 1) {
        opacity.current = Math.min(1, opacity.current + delta * 2);
        materialRef.current.opacity = opacity.current;
      }

      // Bob up and down
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.3;
      
      // Rotate
      groupRef.current.rotation.y += delta;
    } else {
      // Fade out
      if (opacity.current > 0) {
        opacity.current = Math.max(0, opacity.current - delta * 3);
        materialRef.current.opacity = opacity.current;
      }
    }
  });

  if (!visible && opacity.current === 0) return null;

  return (
    <group ref={groupRef} position={[position[0], position[1], position[2]]}>
      {/* Arrow shaft */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 1, 8]} />
        <meshStandardMaterial
          ref={materialRef}
          color={getSeverityColor()}
          emissive={getSeverityColor()}
          emissiveIntensity={0.5}
          transparent
          opacity={0}
        />
      </mesh>

      {/* Arrow head (cone) */}
      <mesh position={[0, 1, 0]} rotation={[0, 0, 0]}>
        <coneGeometry args={[0.2, 0.4, 8]} />
        <meshStandardMaterial
          color={getSeverityColor()}
          emissive={getSeverityColor()}
          emissiveIntensity={0.8}
          transparent
          opacity={opacity.current}
        />
      </mesh>

      {/* Glow ring */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.3, 0.5, 32]} />
        <meshBasicMaterial
          color={getSeverityColor()}
          transparent
          opacity={opacity.current * 0.3}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
};

export default AlertArrow;
