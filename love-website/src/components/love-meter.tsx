'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function LoveMeter() {
  const [progress, setProgress] = useState(0);
  const [overflowing, setOverflowing] = useState(false);
  const [showLabel, setShowLabel] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const pct = Math.min((scrollTop / docHeight) * 100, 100);
      setProgress(pct);

      if (pct >= 100 && !overflowing) {
        setOverflowing(true);
      } else if (pct < 100 && overflowing) {
        setOverflowing(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const timer = setTimeout(() => setShowLabel(true), 500);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, [overflowing]);

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      {/* Label */}
      <AnimatePresence>
        {showLabel && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-2 right-4 flex items-center gap-2"
          >
            <span className="text-xs font-medium" style={{ fontFamily: 'var(--font-playfair)', color: '#d4af37' }}>
              Love Meter ❤️
            </span>
            {overflowing && (
              <motion.span
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-xs font-medium"
                style={{ color: '#ff69b4' }}
              >
                Overflowing! 💖
              </motion.span>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress bar track */}
      <div className="w-full h-[6px]" style={{ background: 'rgba(255,255,255,0.05)' }}>
        <div
          className={[
            'h-full rounded-r-full',
            overflowing ? 'love-meter-pulse' : '',
          ].join(' ')}
          style={{
            background: 'linear-gradient(90deg, #d4af37, #e8b84a, #ff69b4, #ff85a2)',
            width: `${progress}%`,
            transition: 'width 0.3s ease-out',
          }}
        />
      </div>
    </div>
  );
}
