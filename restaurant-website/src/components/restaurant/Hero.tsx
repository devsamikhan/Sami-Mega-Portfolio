'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-restaurant.png"
          alt="La Maison Dorée restaurant interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/40 to-transparent" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-px h-32 bg-gradient-to-b from-transparent via-gold-light/40 to-transparent hidden lg:block" />
      <div className="absolute bottom-20 right-10 w-px h-32 bg-gradient-to-b from-transparent via-gold-light/40 to-transparent hidden lg:block" />
      <div className="absolute top-1/4 right-1/4 w-2 h-2 rounded-full bg-gold-light/30 hidden lg:block" />
      <div className="absolute bottom-1/3 left-1/4 w-1.5 h-1.5 rounded-full bg-gold-light/20 hidden lg:block" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Subtitle */}
          <p className="text-gold-light uppercase tracking-[0.4em] text-xs sm:text-sm mb-6 font-medium">
            Est. 1987 — Culinary Excellence
          </p>

          {/* Main Title */}
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-cream font-bold mb-6 leading-tight">
            La Maison{' '}
            <span className="gold-shimmer">Dorée</span>
          </h1>

          {/* Decorative line */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className="w-16 sm:w-24 h-px bg-gradient-to-r from-transparent to-gold-light/60" />
            <svg width="20" height="20" viewBox="0 0 20 20" className="text-gold-light/60">
              <path d="M10 0L12.5 7.5L20 10L12.5 12.5L10 20L7.5 12.5L0 10L7.5 7.5Z" fill="currentColor" />
            </svg>
            <span className="w-16 sm:w-24 h-px bg-gradient-to-l from-transparent to-gold-light/60" />
          </div>

          {/* Tagline */}
          <p className="text-cream/80 text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            Where every dish tells a story and every moment becomes a memory.
            Experience the art of French-inspired cuisine.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => scrollTo('reservations')}
                size="lg"
                className="bg-gold hover:bg-gold-light text-charcoal font-semibold px-8 sm:px-12 py-6 text-base tracking-wide rounded-none"
              >
                Reserve Your Table
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => scrollTo('menu')}
                variant="outline"
                size="lg"
                className="border-gold-light/50 text-cream hover:bg-gold-light/10 hover:text-gold-light px-8 sm:px-12 py-6 text-base tracking-wide rounded-none bg-transparent"
              >
                Explore Menu
              </Button>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.button
            onClick={() => scrollTo('about')}
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="text-cream/60 hover:text-gold-light transition-colors"
          >
            <ChevronDown className="w-6 h-6" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
