'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface StatItem {
  label: string;
  target: number;
  emoji: string;
  suffix?: string;
  isSpecial?: boolean;
  specialDisplay?: string;
}

const stats: StatItem[] = [
  { label: 'Days Together', target: 1000, emoji: '📅' },
  { label: "Times I Thought of You Today", target: 0, emoji: '💭', isSpecial: true, specialDisplay: '∞' },
  { label: 'Reasons I Smile Because of You', target: 1000000, emoji: '😊' },
  { label: 'Times I Want to Kiss You', target: 0, emoji: '💋', isSpecial: true, specialDisplay: 'Every Second' },
];

function formatNumber(num: number): string {
  if (num >= 1000000) return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (num >= 1000) return (num / 1000).toFixed(num >= 10000 ? 0 : 1).replace(/\.0$/, '') + 'K';
  return num.toLocaleString();
}

function AnimatedCounter({ stat, inView }: { stat: StatItem; inView: boolean }) {
  const [value, setValue] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    if (stat.isSpecial) return;
    hasAnimated.current = true;

    const duration = 2000;
    const startTime = Date.now();
    const target = stat.target;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setValue(target);
      }
    };

    requestAnimationFrame(animate);
  }, [inView, stat]);

  return (
    <div className="glass-card rounded-xl p-6 md:p-8 text-center">
      <span className="text-3xl md:text-4xl mb-3 block">{stat.emoji}</span>
      <div
        className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-2 ${inView && !stat.isSpecial ? 'count-glow' : ''}`}
        style={{
          fontFamily: 'var(--font-playfair)',
          color: '#d4af37',
          transition: 'opacity 0.3s ease',
        }}
      >
        {stat.isSpecial
          ? (inView ? stat.specialDisplay : '0')
          : formatNumber(value)}
      </div>
      <p className="text-sm leading-relaxed" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
        {stat.label}
      </p>
    </div>
  );
}

export default function FunStats() {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative py-24 md:py-32 px-6">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(212, 175, 55, 0.08) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p
            className="text-sm tracking-[0.3em] uppercase mb-3"
            style={{ color: '#d4af37' }}
          >
            Because numbers don&apos;t lie
          </p>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl mb-4"
            style={{ fontFamily: 'var(--font-great-vibes)' }}
          >
            Our Love In Numbers 📊
          </h2>
          <div className="w-20 h-[1px] mx-auto" style={{ background: 'linear-gradient(90deg, transparent, #d4af37, transparent)' }} />
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 md:gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <AnimatedCounter stat={stat} inView={inView} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
