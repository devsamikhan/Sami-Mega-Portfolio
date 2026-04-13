'use client';

import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const milestones = [
  {
    title: 'The Day We Met',
    description: 'My heart knew before my mind did',
    icon: '💕',
  },
  {
    title: 'Our First Date',
    description: 'Nervous hands, racing heart, perfect evening',
    icon: '🌹',
  },
  {
    title: 'Falling In Love',
    description: 'Like gravity, I couldn\'t resist',
    icon: '✨',
  },
  {
    title: 'Our First Adventure',
    description: 'Every moment together is an adventure',
    icon: '🗺️',
  },
  {
    title: 'Today',
    description: 'The day I ask you to be mine forever',
    icon: '💍',
  },
];

export default function TimelineSection() {
  return (
    <section className="relative py-24 md:py-32 px-6 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, #1a0a0a 0%, #2d0a1a 30%, #1a0a0a 100%)',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto">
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
            Our beautiful story
          </p>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl mb-4"
            style={{ fontFamily: 'var(--font-great-vibes)' }}
          >
            Our Journey Together
          </h2>
          <div className="w-20 h-[1px] mx-auto" style={{ background: 'linear-gradient(90deg, transparent, #d4af37, transparent)' }} />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] timeline-line md:-translate-x-[1px]" />

          {milestones.map((milestone, index) => {
            const isLeft = index % 2 === 0;
            return (
              <motion.div
                key={milestone.title}
                initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className={`relative flex items-center mb-12 last:mb-0 ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                  <div className="timeline-dot w-4 h-4 rounded-full flex items-center justify-center">
                    <Heart className="w-2 h-2 text-white fill-white" />
                  </div>
                </div>

                {/* Content Card */}
                <div
                  className={`ml-10 md:ml-0 md:w-[calc(50%-2rem)] ${
                    isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'
                  }`}
                >
                  <div className="glass-card rounded-xl p-5 md:p-6">
                    <span className="text-2xl mb-2 block">{milestone.icon}</span>
                    <h3
                      className="text-lg md:text-xl mb-2"
                      style={{ fontFamily: 'var(--font-playfair)', color: '#d4af37' }}
                    >
                      {milestone.title}
                    </h3>
                    <p className="text-sm" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                      {milestone.description}
                    </p>
                  </div>
                </div>

                {/* Spacer for the other side */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
