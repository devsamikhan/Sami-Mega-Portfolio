'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GIFTS = [
  {
    id: 0,
    color: '#ff69b4',
    lidColor: '#e8558a',
    emoji: '🗺️',
    title: 'A Lifetime of Adventures',
    text: 'I promise to explore the world with you, one sunrise at a time. Every road trip, every spontaneous detour, every hidden gem we discover together.',
  },
  {
    id: 1,
    color: '#d4af37',
    lidColor: '#b8960b',
    emoji: '💛',
    title: 'My Heart, Forever',
    text: 'I promise to love you on your best days and your worst. To be your biggest cheerleader, your safe harbor, and your forever home.',
  },
  {
    id: 2,
    color: '#dda0dd',
    lidColor: '#c485c4',
    emoji: '💜',
    title: 'Unconditional Love',
    text: 'I promise to make you laugh when you want to cry, hold you tight when you need warmth, and remind you every single day that you are my everything.',
  },
];

interface GiftState {
  unwrapped: boolean;
  animating: boolean;
  phase: 'closed' | 'shaking' | 'lid-off' | 'revealed';
}

export default function GiftBoxes() {
  const [gifts, setGifts] = useState<GiftState[]>(GIFTS.map(() => ({ unwrapped: false, animating: false, phase: 'closed' })));
  const [claimedCount, setClaimedCount] = useState(0);

  const unwrap = useCallback((idx: number) => {
    if (gifts[idx].animating || gifts[idx].unwrapped) return;
    if (gifts.some(g => g.animating)) return;

    setGifts(prev => prev.map((g, i) => i === idx ? { ...g, animating: true, phase: 'shaking' } : g));

    setTimeout(() => {
      setGifts(prev => prev.map((g, i) => i === idx ? { ...g, phase: 'lid-off' } : g));
    }, 500);

    setTimeout(() => {
      setGifts(prev => prev.map((g, i) => i === idx ? { ...g, phase: 'revealed', unwrapped: true, animating: false } : g));
      setClaimedCount(c => c + 1);
    }, 1200);
  }, [gifts]);

  return (
    <section className="relative py-24 md:py-32 px-6">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(212,175,55,0.06) 0%, transparent 70%)' }} />
      <div className="relative z-10 max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-12">
          <p className="text-sm tracking-[0.3em] uppercase mb-3" style={{ color: '#d4af37' }}>You deserve the world</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-4" style={{ fontFamily: 'var(--font-great-vibes)' }}>Surprises For You 🎁</h2>
          <div className="w-20 h-[1px] mx-auto" style={{ background: 'linear-gradient(90deg, transparent, #d4af37, transparent)' }} />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {GIFTS.map((gift, idx) => {
            const state = gifts[idx];
            if (state.unwrapped) {
              return (
                <motion.div
                  key={gift.id}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="glass-card rounded-xl p-6 text-center"
                  style={{ borderColor: `${gift.color}40` }}
                >
                  <span className="text-4xl block mb-3">{gift.emoji}</span>
                  <h3 className="text-lg mb-3" style={{ fontFamily: 'var(--font-playfair)', color: '#d4af37' }}>{gift.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.7)' }}>{gift.text}</p>
                </motion.div>
              );
            }

            return (
              <motion.div
                key={gift.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="flex flex-col items-center"
              >
                <div
                  onClick={() => unwrap(idx)}
                  className={`relative cursor-pointer ${!state.animating ? 'gift-bob' : ''}`}
                  style={{ width: '140px', height: '160px' }}
                >
                  {/* Box body */}
                  <div
                    className="absolute bottom-0 left-0 right-0 rounded-lg"
                    style={{
                      height: '110px',
                      background: `linear-gradient(135deg, ${gift.color}, ${gift.lidColor})`,
                      boxShadow: `0 8px 30px rgba(0,0,0,0.3), inset 0 -4px 10px rgba(0,0,0,0.2)`,
                      animation: state.phase === 'shaking' ? 'giftShake 0.5s ease-in-out' : undefined,
                    }}
                  >
                    {/* Ribbon vertical */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 rounded" style={{ height: '100%', background: 'rgba(255,255,255,0.25)' }} />
                    {/* Ribbon horizontal */}
                    <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-4 rounded" style={{ background: 'rgba(255,255,255,0.25)' }} />
                    {/* Glow when lid off */}
                    {state.phase === 'lid-off' && (
                      <div className="absolute inset-0 rounded-lg gift-glow" style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.4), transparent)' }} />
                    )}
                  </div>

                  {/* Lid */}
                  <AnimatePresence>
                    {state.phase !== 'revealed' && (
                      <motion.div
                        className="absolute left-0 right-0 rounded-t-lg"
                        style={{
                          height: '30px',
                          top: state.phase === 'lid-off' ? undefined : '22px',
                          background: `linear-gradient(135deg, ${gift.lidColor}, ${gift.color})`,
                          boxShadow: '0 -2px 10px rgba(0,0,0,0.2)',
                          transformOrigin: 'bottom center',
                        }}
                        animate={state.phase === 'lid-off' ? { opacity: 0, y: -40, scale: 0.8 } : { opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.5 }}
                      >
                        {/* Ribbon on lid */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-full" style={{ background: 'rgba(255,255,255,0.3)' }} />
                        {/* Bow */}
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center justify-center">
                          <div className="w-5 h-5 rounded-full" style={{ background: `${gift.color}`, boxShadow: `0 0 10px ${gift.color}60` }} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Gift tag */}
                  {state.phase === 'closed' && (
                    <div className="absolute -right-6 top-8 px-2 py-1 rounded text-[8px] rotate-6" style={{ background: '#fdf5e6', color: '#8b0000', fontFamily: 'var(--font-playfair)' }}>
                      To: My Love ❤️
                    </div>
                  )}
                </div>
                {state.phase === 'closed' && (
                  <p className="text-xs mt-3" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-playfair)' }}>
                    Tap to unwrap ✨
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>

        {claimedCount === 3 && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mt-8 text-sm"
            style={{ color: '#d4af37', fontFamily: 'var(--font-playfair)' }}
          >
            Every gift is a piece of my heart 💕
          </motion.p>
        )}
      </div>
    </section>
  );
}
