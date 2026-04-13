'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface ProjectGeometryProps {
  scrollProgress: number;
  projectIndex: number;
  geometryType: string;
  color: string;
}

export default function ProjectGeometry({
  scrollProgress,
  projectIndex,
  geometryType,
  color,
}: ProjectGeometryProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);

  // Each project appears at a specific scroll range
  const startProgress = 0.2 + projectIndex * 0.15;
  const endProgress = startProgress + 0.2;

  const meshColor = new THREE.Color(color);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;

    const time = clock.getElapsedTime();

    // Calculate visibility based on scroll
    const isVisible =
      scrollProgress >= startProgress - 0.05 &&
      scrollProgress <= endProgress + 0.05;

    // Calculate animation progress within the visible range
    const localProgress = Math.max(
      0,
      Math.min(1, (scrollProgress - startProgress) / (endProgress - startProgress))
    );

    // Position: slide in from the right and out to the left
    const xOffset = isVisible
      ? (1 - localProgress) * 4 - 2
      : scrollProgress > endProgress
      ? -4
      : 4;

    groupRef.current.position.x = xOffset;
    groupRef.current.position.y = Math.sin(time * 0.5 + projectIndex) * 0.3;

    // Fade based on visibility
    const alpha = isVisible
      ? Math.sin(localProgress * Math.PI) * 0.7
      : 0;

    groupRef.current.visible = alpha > 0.01;

    if (meshRef.current) {
      const material = meshRef.current.material as THREE.MeshStandardMaterial;
      material.opacity = alpha;
      material.transparent = true;
      meshRef.current.rotation.y = time * 0.3 + projectIndex;
      meshRef.current.rotation.x = time * 0.2;
    }
  });

  const getGeometry = () => {
    switch (geometryType) {
      case 'torusKnot':
        return <torusKnotGeometry args={[0.8, 0.25, 128, 32]} />;
      case 'torus':
        return <torusGeometry args={[0.9, 0.35, 32, 64]} />;
      case 'octahedron':
        return <octahedronGeometry args={[1, 0]} />;
      case 'dodecahedron':
        return <dodecahedronGeometry args={[1, 0]} />;
      case 'cone':
        return <coneGeometry args={[0.8, 1.6, 6]} />;
      case 'icosahedron':
      default:
        return <icosahedronGeometry args={[1, 0]} />;
    }
  };

  return (
    <group ref={groupRef} position={[4, 0, -2]}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.3}>
        <mesh ref={meshRef}>
          {getGeometry()}
          <meshStandardMaterial
            color={meshColor}
            roughness={0.3}
            metalness={0.7}
            wireframe={false}
          />
        </mesh>
        {/* Wireframe overlay */}
        <mesh rotation={[0.1, 0.1, 0]}>
          {getGeometry()}
          <meshBasicMaterial color={color} wireframe transparent opacity={0.2} />
        </mesh>
      </Float>
    </group>
  );
}
