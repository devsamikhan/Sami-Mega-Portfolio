'use client';

import { motion } from 'framer-motion';

export default function FooterSection() {
  return (
    <footer className="relative py-12 px-6">
      {/* Divider */}
      <div className="max-w-md mx-auto mb-8">
        <div className="w-24 h-[1px] mx-auto" style={{ background: 'linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.4), transparent)' }} />
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="text-center"
      >
        <p
          className="text-lg md:text-xl"
          style={{ fontFamily: 'var(--font-playfair)', color: 'rgba(255, 255, 255, 0.5)' }}
        >
          Made with <span className="text-red-500">❤️</span> and all my love
        </p>
        <p
          className="mt-2 text-sm"
          style={{ fontFamily: 'var(--font-great-vibes)', color: 'rgba(212, 175, 55, 0.6)' }}
        >
          forever and always
        </p>
      </motion.div>

      {/* Bottom decorative rose */}
      <div className="mt-6 text-center opacity-30">
        <span className="text-2xl">🌹</span>
      </div>
    </footer>
  );
}
