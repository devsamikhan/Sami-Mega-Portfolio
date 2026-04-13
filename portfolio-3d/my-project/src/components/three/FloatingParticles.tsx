'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FloatingParticlesProps {
  count?: number;
  scrollProgress?: number;
}

export default function FloatingParticles({
  count = 500,
  scrollProgress = 0,
}: FloatingParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const { geometry, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    const palette = [
      new THREE.Color('#10b981'),
      new THREE.Color('#f59e0b'),
      new THREE.Color('#ec4899'),
      new THREE.Color('#8b5cf6'),
      new THREE.Color('#06b6d4'),
    ];

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 20;
      positions[i3 + 1] = (Math.random() - 0.5) * 30;
      positions[i3 + 2] = (Math.random() - 0.5) * 15;

      speeds[i] = 0.2 + Math.random() * 0.8;
      sizes[i] = 2 + Math.random() * 4;

      const color = palette[Math.floor(Math.random() * palette.length)];
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));

    return { geometry: geo, speeds };
  }, [count]);

  const shaderMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uScroll: { value: 0 },
          uPixelRatio: { value: typeof window !== 'undefined' ? Math.min(window.devicePixelRatio, 2) : 1 },
        },
        vertexShader: `
          attribute float aSpeed;
          attribute float aSize;
          attribute vec3 aColor;

          uniform float uTime;
          uniform float uScroll;
          uniform float uPixelRatio;

          varying vec3 vColor;
          varying float vAlpha;

          void main() {
            vColor = aColor;

            vec3 pos = position;

            // Float upward with time
            pos.y += uTime * aSpeed * 0.3;

            // Wrap around
            pos.y = mod(pos.y + 15.0, 30.0) - 15.0;

            // Gentle horizontal sway
            pos.x += sin(uTime * 0.5 + position.z * 2.0) * 0.3;
            pos.z += cos(uTime * 0.3 + position.y * 2.0) * 0.2;

            // Scroll-driven vertical offset
            pos.y += uScroll * 10.0;

            // Distance-based alpha
            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            float dist = -mvPosition.z;
            vAlpha = smoothstep(15.0, 2.0, dist) * 0.8;

            gl_Position = projectionMatrix * mvPosition;
            gl_PointSize = aSize * uPixelRatio * (4.0 / -mvPosition.z);
            gl_PointSize = max(gl_PointSize, 1.0);
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          varying float vAlpha;

          void main() {
            float dist = length(gl_PointCoord - vec2(0.5));
            if (dist > 0.5) discard;

            float alpha = smoothstep(0.5, 0.1, dist) * vAlpha;
            gl_FragColor = vec4(vColor, alpha);
          }
        `,
      }),
    []
  );

  useFrame(({ clock }) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = clock.getElapsedTime();
      materialRef.current.uniforms.uScroll.value = scrollProgress;
    }
  });

  return (
    <points
      ref={pointsRef}
      geometry={geometry}
      material={shaderMaterial}
      frustumCulled={false}
    />
  );
}
