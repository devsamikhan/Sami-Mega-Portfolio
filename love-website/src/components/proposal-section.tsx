'use client';

import { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

interface ProposalSectionProps {
  onYes: () => void;
  celebrating: boolean;
}

const funnyTexts = [
  "Think again? 🥺",
  "Are you sure? 😢",
  "Please? 🙏",
  "Give me a chance! 💔",
  "I'll wait forever... 😞",
  "Pretty please? 🌹",
  "Don't break my heart... 💔",
  "My knees are hurting from proposing... 🦵",
  "I already told my mom... 😅",
  "The ring was expensive! 💸",
  "I rehearsed this 100 times! 😤",
  "Okay fine, I'll just cry here alone... 😭",
  "Even my dog thinks you should say yes! 🐕",
  "I'll write you a song... 🎵",
  "Fine... but I'm not taking no for an answer! 💪",
];

export default function ProposalSection({ onYes, celebrating }: ProposalSectionProps) {
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [noHoverCount, setNoHoverCount] = useState(0);
  const [noVisible, setNoVisible] = useState(true);
  const [noPoofing, setNoPoofing] = useState(false);
  const [yesScale, setYesScale] = useState(1);
  const [noScale, setNoScale] = useState(1);

  const handleNoHover = useCallback(() => {
    if (!containerRef.current) return;

    const newCount = noHoverCount + 1;
    setNoHoverCount(newCount);

    // Yes button grows +10% each time, max 150%
    const newYesScale = Math.min(1 + newCount * 0.1, 1.5);
    setYesScale(newYesScale);

    // No button shrinks -15% each time, min 30%
    const newNoScale = Math.max(1 - newCount * 0.15, 0.3);
    setNoScale(newNoScale);

    // After 8 hovers, poof the no button
    if (newCount >= 8) {
      setNoPoofing(true);
      setTimeout(() => {
        setNoVisible(false);
      }, 600);
      return;
    }

    // Move the No button to random position
    const container = containerRef.current.getBoundingClientRect();
    const padding = 80;
    const newX = Math.random() * (container.width - padding * 2) - (container.width / 2 - padding);
    const newY = Math.random() * (container.height - padding * 2) - (container.height / 2 - padding);
    setNoPos({ x: newX, y: newY });
  }, [noHoverCount]);

  return (
    <section
      id="proposal"
      className="relative py-24 md:py-32 px-6 overflow-hidden"
      ref={containerRef}
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(139, 0, 0, 0.2) 0%, rgba(26, 10, 10, 1) 70%)',
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Ring Image with Glow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative inline-block mb-10"
        >
          <div className={`relative w-48 h-48 md:w-64 md:h-64 mx-auto ${celebrating ? 'proposal-glow' : 'sparkle-ring'}`}>
            <Image
              src="/images/ring.png"
              alt="Engagement ring"
              fill
              className="object-contain rounded-full"
              priority
              sizes="(max-width: 768px) 192px, 256px"
            />
          </div>

          {/* Orbiting sparkles */}
          {!celebrating && (
            <>
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <div
                  key={deg}
                  className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full"
                  style={{
                    background: '#d4af37',
                    boxShadow: '0 0 6px #d4af37, 0 0 12px rgba(212,175,55,0.5)',
                    animation: `sparkleOrbit ${3 + (deg % 3)}s linear infinite`,
                    animationDelay: `${deg / 360}s`,
                  }}
                />
              ))}
            </>
          )}
        </motion.div>

        {/* Proposal Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h2
            className={`text-4xl md:text-6xl lg:text-7xl mb-8 ${celebrating ? '' : 'heartbeat'}`}
            style={{ fontFamily: 'var(--font-great-vibes)', color: '#d4af37' }}
          >
            Will You Marry Me?
          </h2>
        </motion.div>

        {/* Buttons */}
        {!celebrating && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col items-center gap-4"
          >
            {/* Yes Button - Grows with each No hover */}
            <motion.button
              animate={{ scale: yesScale }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              whileHover={{ scale: yesScale * 1.05 }}
              whileTap={{ scale: yesScale * 0.95 }}
              onClick={onYes}
              className="px-10 py-4 rounded-full text-xl md:text-2xl font-semibold text-white cursor-pointer shadow-2xl"
              style={{
                fontFamily: 'var(--font-playfair)',
                background: 'linear-gradient(135deg, #d4af37, #ff69b4, #d4af37)',
                backgroundSize: '200% 200%',
                boxShadow: `0 0 ${30 * yesScale}px rgba(212, 175, 55, 0.4), 0 0 ${60 * yesScale}px rgba(255, 105, 180, 0.2)`,
              }}
            >
              Yes! 💍
            </motion.button>

            {/* No Button - Shrinks and runs away */}
            <div className="relative w-full h-32 flex items-center justify-center">
              <AnimatePresence>
                {noVisible && (
                  <motion.button
                    ref={noButtonRef}
                    animate={{
                      x: noPos.x,
                      y: noPos.y,
                      scale: noPoofing ? 0 : noScale,
                    }}
                    exit={{ opacity: 0, scale: 0 }}
                    transition={{
                      type: noPoofing ? 'tween' : 'spring',
                      stiffness: 260,
                      damping: 20,
                      mass: 0.5,
                      duration: noPoofing ? 0.6 : undefined,
                    }}
                    onMouseEnter={handleNoHover}
                    onTouchStart={handleNoHover}
                    className={`absolute px-4 py-2 rounded-full text-sm border border-white/20 text-white/40 bg-white/5 cursor-pointer ${
                      noPoofing ? 'no-button-poof' : 'no-button'
                    }`}
                    style={{
                      fontFamily: 'var(--font-playfair)',
                      fontSize: `${Math.max(0.7, noScale * 0.875)}rem`,
                    }}
                  >
                    {noHoverCount > 0
                      ? funnyTexts[Math.min(noHoverCount - 1, funnyTexts.length - 1)]
                      : "Let me think..."}
                    <span className="ml-1">💧</span>
                  </motion.button>
                )}
              </AnimatePresence>

              {/* Poof text when no button disappears */}
              {!noVisible && noHoverCount >= 8 && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm"
                  style={{ color: '#ff69b4', fontFamily: 'var(--font-playfair)' }}
                >
                  See? That wasn&apos;t an option! 😏
                </motion.p>
              )}
            </div>
          </motion.div>
        )}

        {/* Celebration Message */}
        {celebrating && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
          >
            <p
              className="text-3xl md:text-5xl lg:text-6xl mt-6 mb-4"
              style={{ fontFamily: 'var(--font-great-vibes)', color: '#ff69b4' }}
            >
              She Said Yes! 💕
            </p>
            <p
              className="text-lg md:text-xl"
              style={{ fontFamily: 'var(--font-playfair)', color: 'rgba(255, 255, 255, 0.8)' }}
            >
              You Made Me The Happiest Person Alive! 💖
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
