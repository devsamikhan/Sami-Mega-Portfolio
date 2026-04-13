'use client';

import { useEffect, useRef, useCallback, useState } from 'react';

interface BurstHeart {
  id: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
  rot: number;
  size: number;
  emoji: string;
  anim: string;
}

const EMOJIS = ['❤️', '💕', '💖', '💗', '🌹'];
const ANIMS = ['heartBurst1', 'heartBurst2', 'heartBurst3'];
const MAX_HEARTS = 60;

export default function HeartBurst() {
  const [hearts, setHearts] = useState<BurstHeart[]>([]);
  const idRef = useRef(0);
  const lastSpawn = useRef(0);

  const createBurst = useCallback((x: number, y: number) => {
    const now = Date.now();
    if (now - lastSpawn.current < 100) return;
    lastSpawn.current = now;

    const count = 8 + Math.floor(Math.random() * 5);
    const newHearts: BurstHeart[] = Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
      const dist = 80 + Math.random() * 120;
      return {
        id: idRef.current++,
        x, y,
        tx: Math.cos(angle) * dist,
        ty: Math.sin(angle) * dist,
        rot: Math.random() * 360 - 180,
        size: 10 + Math.random() * 14,
        emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
        anim: ANIMS[Math.floor(Math.random() * ANIMS.length)],
      };
    });

    setHearts(prev => [...prev.slice(-MAX_HEARTS + count), ...newHearts]);
    setTimeout(() => {
      setHearts(prev => prev.filter(h => !newHearts.some(nh => nh.id === h.id)));
    }, 900);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => createBurst(e.clientX, e.clientY);
    const touchHandler = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) createBurst(t.clientX, t.clientY);
    };
    window.addEventListener('click', handler, { passive: true });
    window.addEventListener('touchstart', touchHandler, { passive: true });
    return () => {
      window.removeEventListener('click', handler);
      window.removeEventListener('touchstart', touchHandler);
    };
  }, [createBurst]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[42] overflow-hidden">
      {hearts.map(h => (
        <span
          key={h.id}
          className="heart-burst"
          style={{
            left: h.x,
            top: h.y,
            fontSize: h.size,
            '--tx': `${h.tx}px`,
            '--ty': `${h.ty}px`,
            '--rot': `${h.rot}deg`,
            animation: `${h.anim} 0.8s ease-out forwards`,
          } as React.CSSProperties}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  );
}
