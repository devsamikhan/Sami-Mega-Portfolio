'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PAIRS = ['💕', '🌹', '💍', '👩‍❤️‍👨', '✨', '💋'];

interface Card {
  id: number;
  emoji: string;
  pairId: number;
  flipped: boolean;
  matched: boolean;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function createCards(): Card[] {
  const cards: Card[] = [];
  PAIRS.forEach((emoji, idx) => {
    cards.push({ id: idx * 2, emoji, pairId: idx, flipped: false, matched: false });
    cards.push({ id: idx * 2 + 1, emoji, pairId: idx, flipped: false, matched: false });
  });
  return shuffle(cards);
}

export default function MemoryGame() {
  const [cards, setCards] = useState<Card[]>([]);
  const [ready, setReady] = useState(false);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [started, setStarted] = useState(false);
  const [won, setWon] = useState(false);
  const [checking, setChecking] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setCards(createCards());
      setReady(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (started && !won) {
      timerRef.current = setInterval(() => setTime(t => t + 1), 1000);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [started, won]);

  const handleFlip = useCallback((index: number) => {
    if (checking) return;
    if (cards[index].flipped || cards[index].matched) return;
    if (flipped.length === 2) return;
    if (!started) setStarted(true);

    const newCards = [...cards];
    newCards[index] = { ...newCards[index], flipped: true };
    setCards(newCards);
    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      setChecking(true);
      const [a, b] = newFlipped;
      if (cards[a].pairId === cards[b].pairId) {
        setTimeout(() => {
          setCards(prev => {
            const updated = prev.map((c, i) => (i === a || i === b ? { ...c, matched: true } : c));
            if (updated.every(c => c.matched)) setWon(true);
            return updated;
          });
          setFlipped([]);
          setChecking(false);
        }, 500);
      } else {
        setTimeout(() => {
          setCards(prev => prev.map((c, i) => (i === a || i === b ? { ...c, flipped: false } : c)));
          setFlipped([]);
          setChecking(false);
        }, 1000);
      }
    }
  }, [cards, flipped, checking, started]);

  const reset = () => {
    setCards(createCards());
    setFlipped([]);
    setMoves(0);
    setTime(0);
    setStarted(false);
    setWon(false);
    setChecking(false);
  };

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;
  const getMessage = () => {
    if (moves <= 15) return "Perfect memory! You never forget a moment of us! 💖";
    if (moves <= 25) return "Great job! You remember all the important things! ❤️";
    return "Well, at least you're cute! I love you anyway! 🤗";
  };

  return (
    <section className="relative py-24 md:py-32 px-6">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #1a0a0a 0%, #2d0a1a 50%, #1a0a0a 100%)' }} />
      <div className="relative z-10 max-w-xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-10">
          <p className="text-sm tracking-[0.3em] uppercase mb-3" style={{ color: '#d4af37' }}>Let&apos;s play a game</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl mb-4" style={{ fontFamily: 'var(--font-great-vibes)' }}>Love Memory Game 🧠💕</h2>
          <div className="w-20 h-[1px] mx-auto" style={{ background: 'linear-gradient(90deg, transparent, #d4af37, transparent)' }} />
        </motion.div>

        {started && (
          <div className="flex justify-center gap-8 mb-6 text-sm" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-playfair)' }}>
            <span>Moves: <strong style={{ color: '#d4af37' }}>{moves}</strong></span>
            <span>Time: <strong style={{ color: '#d4af37' }}>{formatTime(time)}</strong></span>
          </div>
        )}

        {!ready ? (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="memory-card" style={{ aspectRatio: '1' }}>
                <div className="memory-card-inner">
                  <div className="memory-card-face memory-card-back glass-card flex items-center justify-center">
                    <span className="text-2xl md:text-3xl">❤️</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {cards.map((card, idx) => (
            <div key={card.id} className="memory-card" style={{ aspectRatio: '1' }}>
              <div className={`memory-card-inner ${card.flipped || card.matched ? 'flipped' : ''}`}>
                <div className="memory-card-face memory-card-back glass-card flex flex-col items-center justify-center gap-1 cursor-pointer hover:border-white/30 transition-all" onClick={() => handleFlip(idx)}>
                  <span className="text-2xl md:text-3xl">❤️</span>
                </div>
                <div className="memory-card-face memory-card-front" style={{
                  background: card.matched ? 'rgba(212,175,55,0.15)' : 'rgba(139,0,0,0.2)',
                  border: card.matched ? '2px solid rgba(212,175,55,0.5)' : '2px solid rgba(212,175,55,0.2)',
                  borderRadius: '12px',
                  boxShadow: card.matched ? '0 0 15px rgba(212,175,55,0.4)' : 'none',
                }}>
                  <span className="text-3xl md:text-4xl">{card.emoji}</span>
                </div>
              </div>
            </div>
          ))}
          </motion.div>
        )}

        {won && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass-card rounded-xl p-8 mt-8 text-center">
            <p className="text-4xl mb-4">🎉</p>
            <h3 className="text-2xl mb-2" style={{ fontFamily: 'var(--font-great-vibes)', color: '#d4af37' }}>You Won!</h3>
            <p className="text-sm mb-1" style={{ color: 'rgba(255,255,255,0.7)' }}>Completed in <strong style={{ color: '#d4af37' }}>{moves}</strong> moves and <strong style={{ color: '#d4af37' }}>{formatTime(time)}</strong></p>
            <p className="text-base mb-6 mt-3" style={{ color: '#ff69b4', fontFamily: 'var(--font-playfair)' }}>{getMessage()}</p>
            <button onClick={reset} className="px-6 py-2 rounded-full text-sm cursor-pointer" style={{ fontFamily: 'var(--font-playfair)', background: 'linear-gradient(135deg, #d4af37, #ff69b4)', color: 'white' }}>
              Play Again 🔄
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
