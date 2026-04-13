'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface StarData {
  id: number;
  x: number;
  y: number;
  wish: string;
  clicked: boolean;
}

const STAR_POSITIONS = [
  { x: 50, y: 8 }, { x: 60, y: 14 }, { x: 68, y: 22 }, { x: 72, y: 34 },
  { x: 70, y: 46 }, { x: 64, y: 56 }, { x: 54, y: 65 }, { x: 44, y: 65 },
  { x: 34, y: 56 }, { x: 28, y: 46 }, { x: 26, y: 34 }, { x: 32, y: 22 },
];

const WISHES = [
  "I wish for a lifetime of your laughter 😊",
  "I wish to hold your hand through everything 🤝",
  "I wish for endless sunsets together 🌅",
  "I wish to be your favorite hello & goodbye 👋",
  "I wish for dance parties in our kitchen 💃",
  "I wish to never stop making you smile 😄",
  "I wish for adventures that fill our souls 🌍",
  "I wish to be the reason you believe in love 💕",
  "I wish for cozy Sundays with you forever 🛋️",
  "I wish to grow old by your side 👴👵",
  "I wish for a love story that never ends 📖",
  "I wish for YOU... always and forever 💍",
];

export default function StarryWishes() {
  const [stars, setStars] = useState<StarData[]>(() =>
    STAR_POSITIONS.map((pos, i) => ({ id: i, x: pos.x, y: pos.y, wish: WISHES[i], clicked: false }))
  );

  const [currentWish, setCurrentWish] = useState('');
  const [showConstellation, setShowConstellation] = useState(false);
  const [allClicked, setAllClicked] = useState(false);

  const clickStar = useCallback((idx: number) => {
    if (stars[idx]?.clicked) return;
    setStars(prev => prev.map((s, i) => i === idx ? { ...s, clicked: true } : s));
    setCurrentWish(WISHES[idx]);

    const remaining = stars.filter(s => !s.clicked && s.id !== idx).length;
    if (remaining === 0) {
      setTimeout(() => {
        setShowConstellation(true);
        setAllClicked(true);
      }, 600);
    }
  }, [stars]);

  const constellationLines = STAR_POSITIONS.map((pos, i) => {
    const next = STAR_POSITIONS[(i + 1) % STAR_POSITIONS.length];
    return { x1: pos.x, y1: pos.y, x2: next.x, y2: next.y, key: i };
  });

  return (
    <section className="relative py-24 md:py-32 px-6" style={{ background: '#0d0510' }}>
      <div className="relative z-10 max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-10">
          <p className="text-sm tracking-[0.3em] uppercase mb-3" style={{ color: '#d4af37' }}>Look up at the sky</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-4" style={{ fontFamily: 'var(--font-great-vibes)' }}>Wish Upon Our Stars ⭐</h2>
          <div className="w-20 h-[1px] mx-auto" style={{ background: 'linear-gradient(90deg, transparent, #d4af37, transparent)' }} />
          {!allClicked && (
            <p className="mt-3 text-sm" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-playfair)' }}>
              Click the stars to unlock our wishes... ({stars.filter(s => s.clicked).length}/12)
            </p>
          )}
        </motion.div>

        {/* Star sky */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative mx-auto"
          style={{ maxWidth: '500px', height: '400px' }}
        >
          {/* Background mini stars */}
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={`bg-${i}`}
              className="absolute rounded-full"
              style={{
                left: `${(i * 37 + 13) % 100}%`,
                top: `${(i * 53 + 7) % 100}%`,
                width: '2px',
                height: '2px',
                background: 'white',
                opacity: 0.15 + ((i * 7) % 10) / 30,
                animation: `starTwinkle ${2 + (i % 3)}s ease-in-out infinite`,
                animationDelay: `${(i * 0.3) % 2}s`,
              }}
            />
          ))}

          {/* Constellation lines */}
          <AnimatePresence>
            {showConstellation && (
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                {constellationLines.map((line, i) => (
                  <motion.line
                    key={line.key}
                    x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2}
                    stroke="rgba(212,175,55,0.4)"
                    strokeWidth="0.5"
                    strokeDasharray="200"
                    initial={{ strokeDashoffset: 200, opacity: 0 }}
                    animate={{ strokeDashoffset: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: i * 0.12 }}
                  />
                ))}
              </svg>
            )}
          </AnimatePresence>

          {/* Interactive stars */}
          {stars.map((star) => (
            <motion.button
              key={star.id}
              onClick={() => clickStar(star.id)}
              className="absolute rounded-full cursor-pointer border-0 outline-none"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: star.clicked ? '16px' : '8px',
                height: star.clicked ? '16px' : '8px',
                background: star.clicked ? '#d4af37' : 'white',
                boxShadow: star.clicked
                  ? '0 0 10px rgba(212,175,55,0.6), 0 0 20px rgba(212,175,55,0.3)'
                  : '0 0 4px rgba(255,255,255,0.3)',
                animation: star.clicked
                  ? 'starGlow 2s ease-in-out infinite'
                  : `starTwinkle ${2 + (star.id % 3)}s ease-in-out infinite`,
                animationDelay: star.clicked ? '0s' : `${star.id * 0.2}s`,
                transform: 'translate(-50%, -50%)',
                zIndex: 5,
              }}
              whileTap={{ scale: 1.5 }}
              aria-label={`Star wish: ${star.wish}`}
            >
              {star.clicked && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute inset-0 rounded-full"
                  style={{ background: 'transparent', animation: 'starBurst 0.6s ease-out forwards' }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Current wish display */}
        <AnimatePresence mode="wait">
          {currentWish && (
            <motion.div
              key={currentWish}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="glass-card rounded-xl p-6 mt-6 text-center"
            >
              <p className="text-sm mb-1" style={{ color: '#d4af37', fontFamily: 'var(--font-playfair)' }}>⭐ A wish for you:</p>
              <p className="text-base" style={{ color: 'rgba(255,255,255,0.9)', fontFamily: 'var(--font-playfair)' }}>{currentWish}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* All clicked message */}
        <AnimatePresence>
          {allClicked && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-center mt-6"
            >
              <p className="text-2xl md:text-3xl" style={{ fontFamily: 'var(--font-great-vibes)', color: '#ff69b4' }}>
                Every wish leads back to you ❤️
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
