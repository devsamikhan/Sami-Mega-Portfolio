'use client';

import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import Confetti from './confetti';

interface CelebrationOverlayProps {
  active: boolean;
}

const futureItems = [
  { emoji: '🏠', text: 'Our First Home', delay: 0.8 },
  { emoji: '✈️', text: 'Adventures We\'ll Take', delay: 1.2 },
  { emoji: '👨‍👩‍👧‍👦', text: 'Family We\'ll Build', delay: 1.6 },
  { emoji: '👴👵', text: 'Growing Old Together', delay: 2.0 },
];

export default function CelebrationOverlay({ active }: CelebrationOverlayProps) {
  const [showConfetti, setShowConfetti] = useState(false);
  const [floatingHearts, setFloatingHearts] = useState<Array<{ id: number; left: string; size: number; duration: string; delay: string }>>([]);
  const [showFuture, setShowFuture] = useState(false);
  const [visibleFutureItems, setVisibleFutureItems] = useState<number>(0);
  const futureRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (active) {
      setShowConfetti(true);
      const hearts = Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        size: 20 + Math.random() * 30,
        duration: `${2 + Math.random() * 4}s`,
        delay: `${Math.random() * 3}s`,
      }));
      setFloatingHearts(hearts);

      // Show future section after a delay
      const futureTimer = setTimeout(() => {
        setShowFuture(true);
      }, 2000);

      return () => clearTimeout(futureTimer);
    }
  }, [active]);

  useEffect(() => {
    if (!showFuture) return;
    if (visibleFutureItems >= futureItems.length) return;

    const timer = setTimeout(() => {
      setVisibleFutureItems((prev) => prev + 1);
    }, 600);

    return () => clearTimeout(timer);
  }, [showFuture, visibleFutureItems]);

  if (!active) return null;

  return (
    <>
      {/* Confetti */}
      {showConfetti && <Confetti />}

      {/* Floating Hearts */}
      <div className="fixed inset-0 pointer-events-none z-[99] overflow-hidden">
        {floatingHearts.map((heart) => (
          <span
            key={heart.id}
            className="rise-heart absolute bottom-0"
            style={{
              left: heart.left,
              fontSize: `${heart.size}px`,
              animationDuration: heart.duration,
              animationDelay: heart.delay,
            }}
          >
            {Math.random() > 0.5 ? '❤️' : '💕'}
          </span>
        ))}
      </div>

      {/* Screen overlay glow */}
      <div
        className="fixed inset-0 pointer-events-none z-[90] celebration-bg"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255, 105, 180, 0.08) 0%, transparent 70%)',
        }}
      />

      {/* Firework bursts */}
      <div className="fixed inset-0 pointer-events-none z-[98] overflow-hidden">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              left: `${15 + i * 18}%`,
              top: `${20 + Math.random() * 30}%`,
            }}
          >
            {Array.from({ length: 8 }).map((_, j) => {
              const angle = (j / 8) * Math.PI * 2;
              const distance = 60 + Math.random() * 40;
              return (
                <div
                  key={j}
                  className="firework-particle"
                  style={{
                    width: '6px',
                    height: '6px',
                    backgroundColor: ['#d4af37', '#ff69b4', '#ff4757', '#ffd700'][Math.floor(Math.random() * 4)],
                    transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)`,
                    animationDelay: `${i * 0.4}s`,
                    animationDuration: `${1 + Math.random()}s`,
                  }}
                />
              );
            })}
          </div>
        ))}
      </div>

      {/* "Our Future Together" Section */}
      {showFuture && (
        <div
          ref={futureRef}
          className="fixed inset-0 z-[95] overflow-y-auto pointer-events-auto"
          style={{
            background: 'linear-gradient(180deg, rgba(26, 10, 10, 0) 0%, rgba(26, 10, 10, 0.9) 15%, rgba(26, 10, 10, 0.95) 50%, rgba(26, 10, 10, 0.9) 85%, rgba(26, 10, 10, 0) 100%)',
          }}
        >
          <div className="min-h-screen flex items-center justify-center px-6 py-24">
            <div className="max-w-2xl mx-auto text-center">
              {/* I Said YES Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="mb-12"
              >
                <div className="yes-badge-pulse inline-block px-8 py-4 rounded-full" style={{ background: 'linear-gradient(135deg, #d4af37, #ff69b4)', boxShadow: '0 0 30px rgba(212, 175, 55, 0.5)' }}>
                  <span className="text-2xl md:text-3xl font-bold text-white" style={{ fontFamily: 'var(--font-playfair)' }}>
                    💍 I Said YES! 💍
                  </span>
                </div>
              </motion.div>

              {/* Heartbeat visual rings */}
              <div className="relative inline-flex items-center justify-center mb-12">
                <div className="absolute w-24 h-24 rounded-full border-2 border-pink-400/50 heartbeat-ring" />
                <div className="absolute w-24 h-24 rounded-full border-2 border-pink-400/50 heartbeat-ring" style={{ animationDelay: '0.5s' }} />
                <div className="absolute w-24 h-24 rounded-full border-2 border-pink-400/50 heartbeat-ring" style={{ animationDelay: '1s' }} />
                <span className="text-5xl heartbeat">💕</span>
              </div>

              {/* Future Section Title */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-4xl md:text-5xl lg:text-6xl mb-12"
                style={{ fontFamily: 'var(--font-great-vibes)', color: '#d4af37' }}
              >
                Our Future Together ✨
              </motion.h2>

              {/* Future Items */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {futureItems.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30, scale: 0.9 }}
                    animate={visibleFutureItems > index ? { opacity: 1, y: 0, scale: 1 } : {}}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="glass-card rounded-xl p-6 md:p-8 text-center"
                    style={{ cursor: 'default' }}
                  >
                    <span className="text-4xl md:text-5xl mb-4 block">{item.emoji}</span>
                    <p
                      className="text-lg md:text-xl"
                      style={{ fontFamily: 'var(--font-playfair)', color: '#d4af37' }}
                    >
                      {item.text}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Closing message */}
              {visibleFutureItems >= futureItems.length && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="mt-16"
                >
                  <div className="w-20 h-[1px] mx-auto mb-8" style={{ background: 'linear-gradient(90deg, transparent, #d4af37, transparent)' }} />
                  <p
                    className="text-2xl md:text-3xl italic"
                    style={{ fontFamily: 'var(--font-great-vibes)', color: '#ff69b4' }}
                  >
                    This is just the beginning...
                  </p>
                  <p
                    className="mt-4 text-base"
                    style={{ fontFamily: 'var(--font-playfair)', color: 'rgba(255, 255, 255, 0.6)' }}
                  >
                    Forever and always, my love 💕
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
