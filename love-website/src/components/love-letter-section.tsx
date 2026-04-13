'use client';

import { motion } from 'framer-motion';
import { useState, useEffect, useRef, useCallback } from 'react';

const FULL_TEXT = `From the moment I met you, my life changed forever. Every day with you feels like a gift I never knew I deserved.

Your smile lights up my darkest days, your laughter is my favorite melody, and your love is the greatest adventure I've ever known.

In your eyes, I found my home. In your arms, I found my peace. In your heart, I found my forever.

This is my story, our story, and the best chapters are yet to be written...`;

export default function LoveLetterSection() {
  const [envelopeState, setEnvelopeState] = useState<'closed' | 'opening' | 'letter-sliding' | 'letter-visible'>('closed');
  const [typedText, setTypedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const hasTriggered = useRef(false);
  const typingRef = useRef<NodeJS.Timeout | null>(null);

  const startTypewriter = useCallback(() => {
    setIsTyping(true);
    let charIndex = 0;

    typingRef.current = setInterval(() => {
      if (charIndex < FULL_TEXT.length) {
        setTypedText(FULL_TEXT.slice(0, charIndex + 1));
        charIndex++;
      } else {
        if (typingRef.current) clearInterval(typingRef.current);
        setIsTyping(false);
      }
    }, 40);
  }, []);

  useEffect(() => {
    return () => {
      if (typingRef.current) clearInterval(typingRef.current);
    };
  }, []);

  useEffect(() => {
    if (envelopeState === 'letter-visible') {
      // Small delay before starting typewriter
      const timer = setTimeout(() => {
        startTypewriter();
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [envelopeState, startTypewriter]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasTriggered.current) {
          hasTriggered.current = true;
          setEnvelopeState('closed');
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleEnvelopeClick = () => {
    if (envelopeState !== 'closed') return;
    setEnvelopeState('opening');

    setTimeout(() => {
      setEnvelopeState('letter-sliding');
      setTimeout(() => {
        setEnvelopeState('letter-visible');
      }, 1000);
    }, 800);
  };

  const paragraphs = typedText.split('\n\n');

  return (
    <section ref={sectionRef} id="love-letter" className="relative py-24 md:py-32 px-6">
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, #1a0a0a 0%, #2d0a1a 50%, #1a0a0a 100%)',
        }}
      />

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p
            className="text-sm tracking-[0.3em] uppercase mb-3"
            style={{ color: '#d4af37' }}
          >
            A letter from my heart
          </p>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl mb-4"
            style={{ fontFamily: 'var(--font-great-vibes)' }}
          >
            My Love Letter 💌
          </h2>
          <div className="w-20 h-[1px] mx-auto" style={{ background: 'linear-gradient(90deg, transparent, #d4af37, transparent)' }} />
        </motion.div>

        {/* Envelope (shown when closed or opening) */}
        {envelopeState !== 'letter-visible' && (
          <div className="flex justify-center mb-8">
            <div
              className={`relative cursor-pointer ${
                envelopeState === 'opening'
                  ? 'envelope-fade-out'
                  : envelopeState === 'letter-sliding'
                    ? 'envelope-fade-out'
                    : ''
              }`}
              onClick={handleEnvelopeClick}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleEnvelopeClick(); }}
            >
              {/* Envelope body */}
              <div
                className="relative w-64 h-44 md:w-80 md:h-52 rounded-lg overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #f5e6d0 0%, #e8d5b8 50%, #f5e6d0 100%)',
                  border: '2px solid rgba(212, 175, 55, 0.3)',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
                }}
              >
                {/* Envelope flap */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1/2 origin-top ${
                    envelopeState === 'opening' ? 'envelope-flap-open' : ''
                  }`}
                  style={{
                    background: 'linear-gradient(135deg, #fdf5e6 0%, #f5e6d0 100%)',
                    clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
                    border: '2px solid rgba(212, 175, 55, 0.2)',
                    borderBottom: 'none',
                    zIndex: 2,
                  }}
                />

                {/* Wax seal */}
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[3] flex items-center justify-center"
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #d4af37, #b8860b)',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.3), inset 0 1px 2px rgba(255,255,255,0.3)',
                  }}
                >
                  <span className="text-xl">❤️</span>
                </div>

                {/* Letter peeking out when opening */}
                {envelopeState === 'letter-sliding' && (
                  <div className="letter-slide-up absolute bottom-2 left-4 right-4 top-4 z-[1] rounded" style={{ background: '#fdf5e6' }}>
                    <p className="text-xs" style={{ color: '#8b0000', fontFamily: 'var(--font-playfair)' }}>
                      My Dearest...
                    </p>
                  </div>
                )}
              </div>

              {/* Click instruction */}
              {envelopeState === 'closed' && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-center mt-4 text-sm"
                  style={{ color: 'rgba(255, 255, 255, 0.5)', fontFamily: 'var(--font-playfair)' }}
                >
                  ✨ Tap to open your love letter ✨
                </motion.p>
              )}
            </div>
          </div>
        )}

        {/* Typewriter Letter Card */}
        {envelopeState === 'letter-visible' && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div
              className="relative rounded-lg p-8 md:p-12 shadow-2xl"
              style={{
                background: 'linear-gradient(135deg, #fdf5e6 0%, #f5e6d0 50%, #fdf5e6 100%)',
                border: '2px solid rgba(212, 175, 55, 0.3)',
                boxShadow: '0 20px 60px rgba(0,0,0,0.4), inset 0 0 80px rgba(139, 0, 0, 0.05)',
              }}
            >
              {/* Corner decorations */}
              <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 opacity-40" style={{ borderColor: '#d4af37' }} />
              <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 opacity-40" style={{ borderColor: '#d4af37' }} />
              <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 opacity-40" style={{ borderColor: '#d4af37' }} />
              <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 opacity-40" style={{ borderColor: '#d4af37' }} />

              {/* Letter heading */}
              <p
                className="text-center text-lg mb-1 tracking-[0.2em] uppercase"
                style={{ fontFamily: 'var(--font-playfair)', color: '#8b0000' }}
              >
                My Dearest
              </p>
              <div className="w-16 h-[1px] mx-auto mb-6" style={{ background: 'linear-gradient(90deg, transparent, #d4af37, transparent)' }} />

              {/* Typewriter Letter body */}
              <div className="letter-text text-base md:text-lg text-center" style={{ color: '#3e2723', minHeight: '200px' }}>
                {paragraphs.map((para, i) => (
                  <p key={i} className={`mb-4 ${i === paragraphs.length - 1 ? 'mb-0' : ''}`}>
                    {para}
                    {i === paragraphs.length - 1 && isTyping && <span className="typewriter-cursor" />}
                  </p>
                ))}
                {!isTyping && typedText.length === 0 && (
                  <span className="typewriter-cursor" />
                )}
              </div>

              {/* Signature */}
              <div className="mt-8 text-right">
                <p
                  className="text-2xl md:text-3xl italic"
                  style={{ fontFamily: 'var(--font-great-vibes)', color: '#8b0000' }}
                >
                  Forever yours
                </p>
                <div className="mt-1 w-24 h-[1px] ml-auto" style={{ background: 'linear-gradient(90deg, transparent, #d4af37)' }} />
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
