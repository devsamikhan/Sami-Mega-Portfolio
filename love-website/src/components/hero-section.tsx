'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';

export default function HeroSection() {
  const scrollToContent = () => {
    const el = document.getElementById('love-letter');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.png"
          alt="Romantic sunset"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* Decorative Vignette */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(26,10,10,0.8) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl">
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-sm md:text-base tracking-[0.35em] uppercase mb-6"
          style={{ color: '#d4af37' }}
        >
          A love story
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.6, ease: 'easeOut' }}
          className="text-6xl md:text-8xl lg:text-9xl mb-6"
          style={{ fontFamily: 'var(--font-great-vibes)' }}
        >
          To My Love
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="w-24 h-[1px] mx-auto mb-6"
          style={{
            background: 'linear-gradient(90deg, transparent, #d4af37, transparent)',
          }}
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="text-lg md:text-xl italic"
          style={{
            fontFamily: 'var(--font-playfair)',
            color: 'rgba(255, 255, 255, 0.8)',
          }}
        >
          The most important question of my life...
        </motion.p>
      </div>

      {/* Scroll Arrow */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        onClick={scrollToContent}
        className="scroll-arrow absolute bottom-10 left-1/2 z-10 text-white/50 hover:text-white/80 transition-colors cursor-pointer"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-8 h-8" />
      </motion.button>
    </section>
  );
}
