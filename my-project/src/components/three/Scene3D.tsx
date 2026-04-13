'use client';

import { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';
import HeroGeometry from './HeroGeometry';
import FloatingParticles from './FloatingParticles';
import ProjectGeometry from './ProjectGeometry';
import { projects } from '@/lib/portfolio-data';

interface Scene3DProps {
  mouseX: number;
  mouseY: number;
  scrollProgress: number;
}

function ScrollLighting({ scrollProgress }: { scrollProgress: number }) {
  const lightRef1 = useRef<THREE.PointLight>(null);
  const lightRef2 = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();

    if (lightRef1.current) {
      lightRef1.current.position.x = Math.sin(time * 0.3) * 5;
      lightRef1.current.position.y = Math.cos(time * 0.2) * 3;
      lightRef1.current.position.z = 3;
      lightRef1.current.intensity = 2 + Math.sin(time) * 0.5;
    }

    if (lightRef2.current) {
      lightRef2.current.position.x = Math.cos(time * 0.25) * 4;
      lightRef2.current.position.y = Math.sin(time * 0.35) * 4;
      lightRef2.current.position.z = 2;
      lightRef2.current.intensity = 1.5 + Math.cos(time * 0.5) * 0.3;
    }
  });

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight ref={lightRef1} color="#10b981" intensity={2} distance={15} />
      <pointLight ref={lightRef2} color="#f59e0b" intensity={1.5} distance={12} />
      <directionalLight position={[5, 5, 5]} intensity={0.5} color="#ffffff" />
    </>
  );
}

function CameraController({ scrollProgress }: { scrollProgress: number }) {
  const targetZ = useRef(5);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  useFrame(({ camera }) => {
    cameraRef.current = camera as THREE.PerspectiveCamera;
    // Subtle camera z-movement based on scroll
    targetZ.current = 5 + scrollProgress * 3;
    const cam = cameraRef.current;
    cam.position.z += (targetZ.current - cam.position.z) * 0.05;
  });

  return null;
}

export default function Scene3D({ mouseX, mouseY, scrollProgress }: Scene3DProps) {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60, near: 0.1, far: 100 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <ScrollLighting scrollProgress={scrollProgress} />
          <CameraController scrollProgress={scrollProgress} />

          {/* Hero geometry - follows mouse and responds to scroll */}
          <HeroGeometry
            mouseX={mouseX}
            mouseY={mouseY}
            scrollProgress={scrollProgress}
          />

          {/* Floating particles throughout the scene */}
          <FloatingParticles count={300} scrollProgress={scrollProgress} />

          {/* Project geometries - appear at different scroll positions */}
          {projects.map((project, index) => (
            <ProjectGeometry
              key={project.id}
              scrollProgress={scrollProgress}
              projectIndex={index}
              geometryType={project.geometryType}
              color={project.color}
            />
          ))}

          {/* Background stars */}
          <Stars
            radius={30}
            depth={50}
            count={1000}
            factor={2}
            saturation={0.2}
            fade
            speed={0.5}
          />

          {/* Post-processing effects */}
          <EffectComposer>
            <Bloom
              luminanceThreshold={0.3}
              luminanceSmoothing={0.9}
              intensity={0.8}
              mipmapBlur
            />
            <Vignette
              offset={0.3}
              darkness={0.5}
              blendFunction={BlendFunction.NORMAL}
            />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
