'use client';

import { motion } from 'framer-motion';
import { Heart, Star, Sun, Music, Home, Sparkles } from 'lucide-react';

const reasons = [
  {
    icon: Heart,
    title: 'Your Smile',
    description: 'Your smile is the first thing I think about when I wake up and the last thing before I sleep',
    color: '#ff69b4',
  },
  {
    icon: Star,
    title: 'Your Kindness',
    description: 'The way you care for everyone around you shows the beautiful soul you are',
    color: '#d4af37',
  },
  {
    icon: Sun,
    title: 'Your Laughter',
    description: 'Your laughter is contagious and fills every room with pure joy',
    color: '#ffb347',
  },
  {
    icon: Music,
    title: 'Your Strength',
    description: 'You inspire me every day with your courage and determination',
    color: '#ff6b8a',
  },
  {
    icon: Home,
    title: 'Your Love',
    description: 'The way you love me makes me believe in forever',
    color: '#e88dad',
  },
  {
    icon: Sparkles,
    title: 'Your Dreams',
    description: 'I want to be part of every dream you have and help make them all come true',
    color: '#dda0dd',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export default function ReasonsSection() {
  return (
    <section className="relative py-24 md:py-32 px-6">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(139, 0, 0, 0.15) 0%, transparent 70%)',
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
            Because you deserve to know
          </p>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl mb-4"
            style={{ fontFamily: 'var(--font-great-vibes)' }}
          >
            Reasons I Love You
          </h2>
          <div className="w-20 h-[1px] mx-auto" style={{ background: 'linear-gradient(90deg, transparent, #d4af37, transparent)' }} />
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                variants={cardVariants}
                className="glass-card rounded-xl p-6 md:p-8 text-center cursor-default"
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
                  style={{
                    background: `linear-gradient(135deg, ${reason.color}20, ${reason.color}10)`,
                    border: `1px solid ${reason.color}30`,
                  }}
                >
                  <Icon className="w-7 h-7" style={{ color: reason.color }} />
                </div>
                <h3
                  className="text-xl mb-3"
                  style={{ fontFamily: 'var(--font-playfair)', color: '#d4af37' }}
                >
                  {reason.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                  {reason.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
