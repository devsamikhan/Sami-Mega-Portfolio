'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ANSWERS = [
  "It is certain... I'll love you forever 💕",
  "Without a doubt... you're my soulmate ✨",
  "Reply hazy... try asking while kissing me 💋",
  "Ask again later... I'm busy admiring you 😍",
  "Don't count on it... because I'll NEVER leave you ❤️",
  "My sources say... you're the most beautiful person alive 🌹",
  "Outlook good... for a lifetime of happiness together 💖",
  "Signs point to... us growing old together 👴👵",
  "Most likely... I'll love you even more tomorrow 💕",
  "Cannot predict now... but I predict forever with you ✨",
  "Absolutely... you make my heart skip beats 💓",
  "The stars say... we're written in the cosmos ⭐",
  "Without question... you're my everything 💗",
  "Better not tell you now... surprise! I love you! 🎁",
  "My reply is... YES, always and forever 💍",
  "Concentrate and ask again... or just say yes to the ring 😏",
  "Very doubtful... that I'll ever stop loving you ❤️",
  "Outlook is... the most beautiful future imaginable 🌈",
  "Yes, definitely... you complete me in every way 💞",
  "As I see it... happily ever after is real 🏰",
];

export default function Magic8Ball() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [shaking, setShaking] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  const shake = useCallback(() => {
    if (!question.trim() || shaking) return;
    setShaking(true);
    setShowAnswer(false);
    setHasAnimated(true);

    setTimeout(() => {
      const ans = ANSWERS[Math.floor(Math.random() * ANSWERS.length)];
      setAnswer(ans);
      setShowAnswer(true);
      setShaking(false);
    }, 1500);
  }, [question, shaking]);

  return (
    <section className="relative py-24 md:py-32 px-6">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(100,0,50,0.1) 0%, transparent 70%)' }} />
      <div className="relative z-10 max-w-lg mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-10">
          <p className="text-sm tracking-[0.3em] uppercase mb-3" style={{ color: '#d4af37' }}>The future awaits</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-4" style={{ fontFamily: 'var(--font-great-vibes)' }}>Magic Love 8-Ball 🔮</h2>
          <div className="w-20 h-[1px] mx-auto" style={{ background: 'linear-gradient(90deg, transparent, #d4af37, transparent)' }} />
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="flex flex-col items-center gap-8">
          {/* 8-Ball */}
          <div className="relative">
            <div
              className={`relative w-44 h-44 md:w-56 md:h-56 rounded-full ${!shaking ? 'float8ball' : ''}`}
              style={{
                background: 'radial-gradient(circle at 35% 35%, #444, #111 50%, #000)',
                boxShadow: '0 10px 40px rgba(0,0,0,0.6), inset 0 -5px 15px rgba(0,0,0,0.5), 0 0 60px rgba(100,0,50,0.2)',
                animation: shaking ? 'shake8ball 1.5s ease-in-out' : undefined,
              }}
            >
              {/* White window */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 md:w-28 md:h-28 rounded-full flex items-center justify-center" style={{ background: 'radial-gradient(circle, #1a1a2e, #0d0d1a)' }}>
                {/* Triangle */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div style={{ width: 0, height: 0, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderBottom: '26px solid #1a237e' }} />
                </div>
                {/* Answer text */}
                <div className="absolute bottom-3 left-2 right-2 text-center">
                  <AnimatePresence mode="wait">
                    {showAnswer && (
                      <motion.p
                        key={answer}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-[9px] md:text-[10px] leading-tight"
                        style={{ color: '#d4af37', fontFamily: 'var(--font-playfair)' }}
                      >
                        {answer}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>
              {/* Shine */}
              <div className="absolute top-6 left-8 w-8 h-8 rounded-full" style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.15), transparent)' }} />
            </div>
          </div>

          {/* Input */}
          <div className="w-full flex flex-col gap-3 items-center">
            <input
              type="text"
              value={question}
              onChange={e => setQuestion(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && shake()}
              placeholder="Type your question about us..."
              className="w-full max-w-sm px-5 py-3 rounded-full text-center text-sm outline-none"
              style={{
                fontFamily: 'var(--font-playfair)',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(212,175,55,0.2)',
                color: 'white',
              }}
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={shake}
              disabled={shaking || !question.trim()}
              className="px-8 py-3 rounded-full text-base font-semibold text-white cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                fontFamily: 'var(--font-playfair)',
                background: 'linear-gradient(135deg, #d4af37, #ff69b4)',
                boxShadow: '0 0 20px rgba(212,175,55,0.3)',
              }}
            >
              {shaking ? 'Shaking... 🔮' : 'Shake ✨'}
            </motion.button>
            {!hasAnimated && (
              <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--font-playfair)' }}>
                Ask about our future... 👀
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
