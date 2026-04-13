'use client';

import { useState, useEffect } from 'react';

const HEART_COUNT = 15;
const HEART_SYMBOLS = ['❤️', '💕', '💖', '💗', '💓', '🩷'];

interface Heart {
  id: number;
  symbol: string;
  left: string;
  size: string;
  duration: string;
  delay: string;
}

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setHearts(
        Array.from({ length: HEART_COUNT }, (_, i) => ({
          id: i,
          symbol: HEART_SYMBOLS[Math.floor(Math.random() * HEART_SYMBOLS.length)],
          left: `${Math.random() * 100}%`,
          size: `${14 + Math.random() * 18}px`,
          duration: `${8 + Math.random() * 12}s`,
          delay: `${Math.random() * 10}s`,
        }))
      );
    });
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[5] overflow-hidden">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="floating-heart"
          style={{
            left: heart.left,
            fontSize: heart.size,
            animationDuration: heart.duration,
            animationDelay: heart.delay,
          }}
        >
          {heart.symbol}
        </span>
      ))}
    </div>
  );
}
