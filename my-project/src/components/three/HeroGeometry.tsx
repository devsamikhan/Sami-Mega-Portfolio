'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

interface HeroGeometryProps {
  mouseX?: number;
  mouseY?: number;
  scrollProgress?: number;
}

export default function HeroGeometry({
  mouseX = 0,
  mouseY = 0,
  scrollProgress = 0,
}: HeroGeometryProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const ringRef1 = useRef<THREE.Mesh>(null);
  const ringRef2 = useRef<THREE.Mesh>(null);

  const accentColor = '#10b981';
  const secondaryColor = '#f59e0b';

  // Track smooth mouse position
  const smoothMouse = useRef({ x: 0, y: 0 });

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();

    // Smooth mouse interpolation
    smoothMouse.current.x += (mouseX - smoothMouse.current.x) * 0.05;
    smoothMouse.current.y += (mouseY - smoothMouse.current.y) * 0.05;

    // Main mesh rotation
    if (meshRef.current) {
      meshRef.current.rotation.x = smoothMouse.current.y * 0.3 + time * 0.1;
      meshRef.current.rotation.y = smoothMouse.current.x * 0.3 + time * 0.15;
      meshRef.current.rotation.z = time * 0.05;

      // Scroll-driven scale and position
      const scale = 1 + Math.sin(scrollProgress * Math.PI) * 0.2;
      meshRef.current.scale.setScalar(scale);
      meshRef.current.position.y = -scrollProgress * 3;
    }

    // Wireframe rotation (slightly offset)
    if (wireRef.current) {
      wireRef.current.rotation.x = -smoothMouse.current.y * 0.2 - time * 0.08;
      wireRef.current.rotation.y = -smoothMouse.current.x * 0.2 + time * 0.12;
      wireRef.current.rotation.z = -time * 0.03;
      wireRef.current.position.y = -scrollProgress * 3;
    }

    // Orbiting rings
    if (ringRef1.current) {
      ringRef1.current.rotation.x = time * 0.3 + scrollProgress * Math.PI;
      ringRef1.current.rotation.z = time * 0.2;
      ringRef1.current.position.y = -scrollProgress * 3;
    }

    if (ringRef2.current) {
      ringRef2.current.rotation.y = time * 0.25 - scrollProgress * Math.PI;
      ringRef2.current.rotation.x = time * 0.15 + Math.PI / 3;
      ringRef2.current.position.y = -scrollProgress * 3;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Main solid icosahedron */}
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
        <mesh ref={meshRef} position={[0, 0, 0]}>
          <icosahedronGeometry args={[1.5, 1]} />
          <MeshDistortMaterial
            color={accentColor}
            roughness={0.2}
            metalness={0.8}
            distort={0.25}
            speed={2}
            transparent
            opacity={0.85}
          />
        </mesh>
      </Float>

      {/* Wireframe overlay */}
      <mesh ref={wireRef} position={[0, 0, 0]}>
        <icosahedronGeometry args={[2, 1]} />
        <meshBasicMaterial
          color={accentColor}
          wireframe
          transparent
          opacity={0.15}
        />
      </mesh>

      {/* Orbiting ring 1 */}
      <mesh ref={ringRef1} position={[0, 0, 0]}>
        <torusGeometry args={[2.8, 0.01, 16, 100]} />
        <meshBasicMaterial color={secondaryColor} transparent opacity={0.4} />
      </mesh>

      {/* Orbiting ring 2 */}
      <mesh ref={ringRef2} position={[0, 0, 0]}>
        <torusGeometry args={[3.2, 0.008, 16, 100]} />
        <meshBasicMaterial color={accentColor} transparent opacity={0.25} />
      </mesh>

      {/* Small orbiting spheres */}
      {[...Array(6)].map((_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        const radius = 2.5;
        return (
          <Float key={i} speed={2 + i * 0.3} floatIntensity={0.8}>
            <mesh
              position={[
                Math.cos(angle) * radius,
                Math.sin(angle) * 0.5,
                Math.sin(angle) * radius,
              ]}
            >
              <sphereGeometry args={[0.06, 16, 16]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? accentColor : secondaryColor}
                emissive={i % 2 === 0 ? accentColor : secondaryColor}
                emissiveIntensity={2}
              />
            </mesh>
          </Float>
        );
      })}
    </group>
  );
}
