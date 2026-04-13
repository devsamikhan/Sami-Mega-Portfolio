'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const COUPONS = [
  { emoji: '💆', title: 'One Free Massage', desc: 'Redeemable anytime, no questions asked' },
  { emoji: '🎬', title: 'Movie Night - Your Pick', desc: "Even if it's a rom-com for the 47th time" },
  { emoji: '🍳', title: 'Breakfast in Bed', desc: 'Served with a side of kisses' },
  { emoji: '🤗', title: 'Unlimited Hugs', desc: 'Valid forever, refillable' },
  { emoji: '🧹', title: 'I Do the Chores', desc: 'One full day of me doing everything' },
  { emoji: '🌹', title: 'Surprise Date Night', desc: 'I plan everything, you just show up' },
  { emoji: '📸', title: 'Couple Photo Shoot', desc: "Because we're adorable and need proof" },
  { emoji: '🍦', title: 'Ice Cream Run', desc: 'At 2am if you want, no judgment' },
];

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  color: string;
}

export default function LoveCoupons() {
  const [claimed, setClaimed] = useState<boolean[]>(new Array(COUPONS.length).fill(false));
  const [confettiPieces, setConfettiPieces] = useState<ConfettiPiece[]>([]);
  const idRef = useRef(0);

  const claim = (idx: number) => {
    if (claimed[idx]) return;
    setClaimed(prev => {
      const next = [...prev];
      next[idx] = true;
      return next;
    });
    // Spawn confetti
    const colors = ['#d4af37', '#ff69b4', '#ff85a2', '#ffd700', '#e88dad'];
    const pieces: ConfettiPiece[] = Array.from({ length: 6 }, () => ({
      id: idRef.current++,
      x: 40 + Math.random() * 20,
      y: 50 + Math.random() * 10,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    setConfettiPieces(prev => [...prev, ...pieces]);
    setTimeout(() => {
      setConfettiPieces(prev => prev.filter(p => !pieces.some(pp => pp.id === p.id)));
    }, 900);
  };

  const claimedCount = claimed.filter(Boolean).length;

  return (
    <section className="relative py-24 md:py-32 px-6">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(255,105,180,0.06) 0%, transparent 70%)' }} />
      <div className="relative z-10 max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-10">
          <p className="text-sm tracking-[0.3em] uppercase mb-3" style={{ color: '#d4af37' }}>No expiry, unlimited uses</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-4" style={{ fontFamily: 'var(--font-great-vibes)' }}>Love Coupons 🎫</h2>
          <div className="w-20 h-[1px] mx-auto" style={{ background: 'linear-gradient(90deg, transparent, #d4af37, transparent)' }} />
          <p className="mt-3 text-sm" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'var(--font-playfair)' }}>
            {claimedCount} of {COUPONS.length} coupons claimed! 💕
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {COUPONS.map((coupon, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="relative"
            >
              <div
                className="relative rounded-lg p-5 overflow-hidden transition-all duration-500"
                style={{
                  background: claimed[idx]
                    ? 'linear-gradient(135deg, #fdf5e6, #f5e6d0)'
                    : 'linear-gradient(135deg, #fdf5e6, #f5e6d0)',
                  borderLeft: `4px dashed ${claimed[idx] ? '#4ade80' : '#d4af37'}`,
                  boxShadow: claimed[idx] ? '0 0 20px rgba(212,175,55,0.3)' : 'none',
                  animation: claimed[idx] ? 'couponPulse 0.5s ease-out' : undefined,
                }}
              >
                {/* Punch holes */}
                <div className="absolute left-[-6px] top-3 w-3 h-3 rounded-full" style={{ background: '#1a0a0a' }} />
                <div className="absolute left-[-6px] bottom-3 w-3 h-3 rounded-full" style={{ background: '#1a0a0a' }} />

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ background: 'rgba(212,175,55,0.15)' }}>
                    <span className="text-xl">{coupon.emoji}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold mb-1" style={{ fontFamily: 'var(--font-playfair)', color: claimed[idx] ? '#4ade80' : '#8b0000' }}>
                      {coupon.title}
                    </h4>
                    <p className="text-xs" style={{ color: claimed[idx] ? '#5d4037' : '#795548' }}>{coupon.desc}</p>
                  </div>
                </div>

                {/* Button */}
                <div className="mt-3 flex justify-end relative">
                  {claimed[idx] ? (
                    <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: 'rgba(74,222,128,0.15)', color: '#4ade80', fontFamily: 'var(--font-playfair)' }}>
                      CLAIMED ✅
                    </span>
                  ) : (
                    <button
                      onClick={() => claim(idx)}
                      className="text-xs font-semibold px-3 py-1 rounded-full cursor-pointer hover:opacity-90 transition-opacity"
                      style={{ background: 'linear-gradient(135deg, #d4af37, #ff69b4)', color: 'white', fontFamily: 'var(--font-playfair)' }}
                    >
                      CLAIM 💕
                    </button>
                  )}
                  {/* Confetti particles */}
                  {confettiPieces.filter(p => !claimed.slice(0, idx).every(c => c)).map(p => (
                    <span key={p.id} className="coupon-confetti" style={{ left: `${p.x}%`, top: `${p.y}%`, width: '6px', height: '6px', borderRadius: '50%', backgroundColor: p.color, position: 'absolute' }} />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {claimedCount === COUPONS.length && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mt-8 text-sm"
            style={{ color: '#d4af37', fontFamily: 'var(--font-playfair)' }}
          >
            All coupons claimed! You own my heart completely 💖
          </motion.p>
        )}
      </div>
    </section>
  );
}
