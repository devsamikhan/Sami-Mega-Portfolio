'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

interface Petal {
  id: number;
  x: number;
  y: number;
  emoji: string;
  size: number;
}

const PETAL_EMOJIS = ['🌹', '🌸', '🩷', '💗', '💕'];
const MAX_PETALS = 20;
const THROTTLE_MS = 100;

export default function RosePetals() {
  const [petals, setPetals] = useState<Petal[]>([]);
  const idCounter = useRef(0);
  const lastSpawn = useRef(0);

  const spawnPetal = useCallback((x: number, y: number) => {
    const now = Date.now();
    if (now - lastSpawn.current < THROTTLE_MS) return;
    lastSpawn.current = now;

    const newPetal: Petal = {
      id: idCounter.current++,
      x,
      y,
      emoji: PETAL_EMOJIS[Math.floor(Math.random() * PETAL_EMOJIS.length)],
      size: 12 + Math.random() * 10,
    };

    setPetals((prev) => {
      const updated = [...prev, newPetal];
      if (updated.length > MAX_PETALS) {
        return updated.slice(updated.length - MAX_PETALS);
      }
      return updated;
    });

    // Remove petal after animation
    setTimeout(() => {
      setPetals((prev) => prev.filter((p) => p.id !== newPetal.id));
    }, 1800);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      spawnPetal(e.clientX, e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [spawnPetal]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[40] overflow-hidden">
      {petals.map((petal) => (
        <span
          key={petal.id}
          className="rose-petal"
          style={{
            left: `${petal.x}px`,
            top: `${petal.y}px`,
            fontSize: `${petal.size}px`,
          }}
        >
          {petal.emoji}
        </span>
      ))}
    </div>
  );
}
