'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Question {
  question: string;
  options: string[];
  correctIndex: number;
}

const questions: Question[] = [
  {
    question: "What's the most important ingredient in our relationship?",
    options: ['Love ❤️', 'Pizza 🍕', 'WiFi 📶', 'Netflix 🎬'],
    correctIndex: 0,
  },
  {
    question: "Who said 'I love you' first?",
    options: ['Me 🙋‍♂️', 'You 🙋‍♀️', 'We said it together 💬', 'My pet 🐾'],
    correctIndex: 0,
  },
  {
    question: "What's our perfect date?",
    options: ['Stargazing together ⭐', 'Doing taxes 💰', 'Watching paint dry 🎨', 'Arguing about directions 🗺️'],
    correctIndex: 0,
  },
  {
    question: "What makes me fall for you more every day?",
    options: ['Everything about you ✨', 'Your cooking 👨‍🍳', 'Your dancing 💃', 'All of the above 🤩'],
    correctIndex: 3,
  },
  {
    question: "Will you remember this day forever?",
    options: ['Absolutely! 💕', 'Maybe? 🤔', 'What day is it? 📅', 'Is this a quiz or a proposal? 💍'],
    correctIndex: 3,
  },
];

export default function LoveQuiz() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [direction, setDirection] = useState<'in' | 'out'>('in');
  const [showMiniCelebration, setShowMiniCelebration] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSelect = (index: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);

    if (index === questions[currentQ].correctIndex) {
      setScore((prev) => prev + 1);
    }

    // For the last question (index 4), if they pick the proposal option, show mini celebration
    if (currentQ === questions.length - 1 && index === questions[currentQ].correctIndex) {
      setTimeout(() => {
        setShowMiniCelebration(true);
      }, 800);
    }

    setTimeout(() => {
      setDirection('out');
      setTimeout(() => {
        if (currentQ < questions.length - 1) {
          setCurrentQ((prev) => prev + 1);
          setSelectedAnswer(null);
          setDirection('in');
        } else {
          setShowResult(true);
        }
      }, 300);
    }, 1000);
  };

  const resetQuiz = () => {
    setCurrentQ(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setQuizStarted(true);
    setDirection('in');
    setShowMiniCelebration(false);
  };

  const getResultMessage = () => {
    if (score === 5) return { emoji: '💖', message: 'Perfect score! You\'re definitely my soulmate!' };
    if (score >= 3) return { emoji: '❤️', message: 'Pretty good! But the right answer is always LOVE' };
    return { emoji: '💕', message: 'Well... the good news is I love you anyway!' };
  };

  return (
    <section ref={containerRef} className="relative py-24 md:py-32 px-6">
      {/* Background */}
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
            Let's have some fun
          </p>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl mb-4"
            style={{ fontFamily: 'var(--font-great-vibes)' }}
          >
            How Well Do You Know Us? 💭
          </h2>
          <div className="w-20 h-[1px] mx-auto" style={{ background: 'linear-gradient(90deg, transparent, #d4af37, transparent)' }} />
        </motion.div>

        {/* Quiz Start */}
        {!quizStarted && !showResult && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-xl p-8 md:p-12 text-center"
          >
            <p className="text-5xl mb-6">🤔</p>
            <h3
              className="text-xl md:text-2xl mb-4"
              style={{ fontFamily: 'var(--font-playfair)', color: '#d4af37' }}
            >
              Ready to test your love knowledge?
            </h3>
            <p className="text-sm mb-8" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
              5 questions about us. No pressure, but I&apos;m watching... 👀
            </p>
            <button
              onClick={() => setQuizStarted(true)}
              className="px-8 py-3 rounded-full text-lg font-semibold text-white cursor-pointer"
              style={{
                fontFamily: 'var(--font-playfair)',
                background: 'linear-gradient(135deg, #d4af37, #ff69b4)',
                boxShadow: '0 0 20px rgba(212, 175, 55, 0.3)',
              }}
            >
              Let&apos;s Go! 💕
            </button>
          </motion.div>
        )}

        {/* Quiz Questions */}
        {quizStarted && !showResult && (
          <div className="relative min-h-[350px]">
            {/* Progress dots */}
            <div className="flex justify-center gap-2 mb-8">
              {questions.map((_, i) => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full transition-all duration-300"
                  style={{
                    background: i < currentQ ? '#d4af37' : i === currentQ ? '#ff69b4' : 'rgba(255,255,255,0.2)',
                    transform: i === currentQ ? 'scale(1.3)' : 'scale(1)',
                  }}
                />
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentQ}
                initial={{ opacity: 0, x: 40, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -40, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className="glass-card rounded-xl p-6 md:p-10"
              >
                {/* Question number */}
                <p className="text-xs tracking-[0.2em] uppercase mb-3" style={{ color: '#ff69b4' }}>
                  Question {currentQ + 1} of {questions.length}
                </p>

                {/* Question text */}
                <h3
                  className="text-lg md:text-xl mb-6"
                  style={{ fontFamily: 'var(--font-playfair)', color: '#d4af37' }}
                >
                  {questions[currentQ].question}
                </h3>

                {/* Options */}
                <div className="grid grid-cols-1 gap-3">
                  {questions[currentQ].options.map((option, i) => {
                    const isCorrect = i === questions[currentQ].correctIndex;
                    const isSelected = selectedAnswer === i;
                    let borderColor = 'rgba(212, 175, 55, 0.15)';
                    let bgColor = 'transparent';
                    let extraClass = '';

                    if (selectedAnswer !== null) {
                      if (isCorrect) {
                        borderColor = '#4ade80';
                        bgColor = 'rgba(74, 222, 128, 0.1)';
                      } else if (isSelected && !isCorrect) {
                        borderColor = '#ef4444';
                        bgColor = 'rgba(239, 68, 68, 0.1)';
                      }
                    }

                    return (
                      <button
                        key={`${currentQ}-${i}`}
                        onClick={() => handleSelect(i)}
                        disabled={selectedAnswer !== null}
                        className="p-4 rounded-lg text-left cursor-pointer transition-all duration-300 border"
                        style={{
                          fontFamily: 'var(--font-playfair)',
                          borderColor,
                          background: bgColor,
                          color: selectedAnswer !== null && !isSelected && !isCorrect
                            ? 'rgba(255,255,255,0.3)'
                            : 'rgba(255,255,255,0.85)',
                        }}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Mini celebration for last question */}
            {showMiniCelebration && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none"
              >
                <div className="text-center">
                  <span className="text-6xl block mb-4">💍</span>
                </div>
              </motion.div>
            )}
          </div>
        )}

        {/* Results */}
        {showResult && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-xl p-8 md:p-12 text-center"
          >
            <p className="text-5xl mb-4">{getResultMessage().emoji}</p>
            <h3
              className="text-2xl md:text-3xl mb-4"
              style={{ fontFamily: 'var(--font-great-vibes)', color: '#d4af37' }}
            >
              Your Score: {score}/{questions.length}
            </h3>
            <p className="text-lg mb-8" style={{ color: 'rgba(255, 255, 255, 0.8)', fontFamily: 'var(--font-playfair)' }}>
              {getResultMessage().message}
            </p>
            <button
              onClick={resetQuiz}
              className="px-6 py-2 rounded-full text-sm font-medium text-white cursor-pointer border border-white/20 hover:border-white/40 transition-colors"
              style={{
                fontFamily: 'var(--font-playfair)',
                background: 'rgba(255,255,255,0.05)',
              }}
            >
              Try Again 🔄
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
