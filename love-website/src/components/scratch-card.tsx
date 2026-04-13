'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';

const HIDDEN_MESSAGE = "I'm the luckiest person alive because I found you. Every love story is beautiful, but ours is my favorite. 💕";

export default function ScratchCard() {
  const [revealed, setRevealed] = useState(false);
  const [scratchProgress, setScratchProgress] = useState(0);
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sparkleId = useRef(0);
  const isDrawing = useRef(false);
  const [hasStarted, setHasStarted] = useState(false);

  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * 2;
    canvas.height = rect.height * 2;
    ctx.scale(2, 2);

    // Create scratch surface with pink/rose gradient
    const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, '#ff69b4');
    gradient.addColorStop(0.3, '#e88dad');
    gradient.addColorStop(0.6, '#ff85a2');
    gradient.addColorStop(1, '#d4af37');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Add some shimmer dots
    for (let i = 0; i < 50; i++) {
      const x = Math.random() * rect.width;
      const y = Math.random() * rect.height;
      ctx.fillStyle = `rgba(255, 255, 255, ${0.1 + Math.random() * 0.2})`;
      ctx.beginPath();
      ctx.arc(x, y, 1 + Math.random() * 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Add text instruction on canvas
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.font = '16px "Playfair Display", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✨ Scratch to reveal ✨', rect.width / 2, rect.height / 2 - 10);
    ctx.font = '12px "Playfair Display", serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.fillText('Use your finger or mouse', rect.width / 2, rect.height / 2 + 15);
  }, []);

  useEffect(() => {
    initCanvas();
  }, [initCanvas]);

  const calculateProgress = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let transparent = 0;
    const total = pixels.length / 4;

    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] === 0) transparent++;
    }

    const pct = transparent / total;
    setScratchProgress(pct);

    if (pct > 0.5 && !revealed) {
      setRevealed(true);
    }
  }, [revealed]);

  const scratch = useCallback((x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const cx = x - rect.left;
    const cy = y - rect.top;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(cx * 2, cy * 2, 30, 0, Math.PI * 2);
    ctx.fill();

    // Add sparkle effect
    const sparkleIdVal = sparkleId.current++;
    setSparkles((prev) => [...prev.slice(-8), { id: sparkleIdVal, x: cx, y: cy }]);
    setTimeout(() => {
      setSparkles((prev) => prev.filter((s) => s.id !== sparkleIdVal));
    }, 600);

    if (!hasStarted) {
      setHasStarted(true);
    }
  }, [revealed, hasStarted]);

  // Throttle progress calculation
  const progressTimer = useRef<NodeJS.Timeout | null>(null);
  const requestProgressCalc = useCallback(() => {
    if (progressTimer.current) return;
    progressTimer.current = setTimeout(() => {
      calculateProgress();
      progressTimer.current = null;
    }, 200);
  }, [calculateProgress]);

  const handleMouseDown = useCallback(() => { isDrawing.current = true; }, []);
  const handleMouseUp = useCallback(() => {
    isDrawing.current = false;
    calculateProgress();
  }, [calculateProgress]);
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing.current) return;
    scratch(e.clientX, e.clientY);
    requestProgressCalc();
  }, [scratch, requestProgressCalc]);

  const handleTouchStart = useCallback(() => { isDrawing.current = true; }, []);
  const handleTouchEnd = useCallback(() => {
    isDrawing.current = false;
    calculateProgress();
  }, [calculateProgress]);
  const handleTouchMove = useCallback((e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    if (!isDrawing.current) return;
    const touch = e.touches[0];
    scratch(touch.clientX, touch.clientY);
    requestProgressCalc();
  }, [scratch, requestProgressCalc]);

  return (
    <section className="relative py-24 md:py-32 px-6">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255, 105, 180, 0.08) 0%, transparent 70%)',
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
            Something special awaits
          </p>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl mb-4"
            style={{ fontFamily: 'var(--font-great-vibes)' }}
          >
            A Secret Message For You 💌
          </h2>
          <div className="w-20 h-[1px] mx-auto" style={{ background: 'linear-gradient(90deg, transparent, #d4af37, transparent)' }} />
        </motion.div>

        {/* Scratch Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div
            className="relative rounded-xl overflow-hidden"
            style={{
              border: '2px solid rgba(212, 175, 55, 0.3)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
            }}
          >
            {/* Hidden message underneath */}
            <div
              className="relative p-8 md:p-12 text-center"
              style={{
                background: 'linear-gradient(135deg, #fdf5e6 0%, #f5e6d0 50%, #fdf5e6 100%)',
                minHeight: '200px',
              }}
            >
              {/* Corner decorations */}
              <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 opacity-30" style={{ borderColor: '#d4af37' }} />
              <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 opacity-30" style={{ borderColor: '#d4af37' }} />
              <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 opacity-30" style={{ borderColor: '#d4af37' }} />
              <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 opacity-30" style={{ borderColor: '#d4af37' }} />

              <p className="text-lg italic leading-relaxed" style={{ fontFamily: 'var(--font-playfair)', color: '#8b0000' }}>
                {HIDDEN_MESSAGE}
              </p>
            </div>

            {/* Canvas overlay */}
            <canvas
              ref={canvasRef}
              className={`absolute inset-0 w-full h-full transition-opacity duration-700 ${
                revealed ? 'opacity-0 pointer-events-none' : 'cursor-pointer'
              }`}
              style={{ touchAction: 'none' }}
              onMouseDown={handleMouseDown}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onMouseMove={handleMouseMove}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onTouchMove={handleTouchMove}
            />

            {/* Sparkle effects */}
            {sparkles.map((s) => (
              <span
                key={s.id}
                className="scratch-sparkle"
                style={{ left: s.x, top: s.y }}
              >
                ✨
              </span>
            ))}
          </div>

          {/* Instruction / Progress */}
          {!revealed && (
            <p className="text-center mt-4 text-sm" style={{ color: 'rgba(255, 255, 255, 0.4)', fontFamily: 'var(--font-playfair)' }}>
              {hasStarted ? 'Keep scratching... 🎨' : 'Scratch to reveal your secret message ✨'}
            </p>
          )}
          {revealed && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mt-4 text-sm"
              style={{ color: '#d4af37', fontFamily: 'var(--font-playfair)' }}
            >
              💕 Message revealed! 💕
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
