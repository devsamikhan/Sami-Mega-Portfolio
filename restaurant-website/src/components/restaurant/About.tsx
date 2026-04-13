'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, Clock, Leaf, FlameKindling } from 'lucide-react';

const stats = [
  { icon: Clock, value: '37', label: 'Years of Excellence' },
  { icon: Award, value: '15', label: 'Culinary Awards' },
  { icon: FlameKindling, value: '50K+', label: 'Happy Guests' },
  { icon: Leaf, value: '100%', label: 'Fresh Ingredients' },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 sm:py-32 bg-cream relative overflow-hidden">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #B8860B 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
              <img
                src="/images/chef-cooking.png"
                alt="Our executive chef preparing a meal"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
            </div>

            {/* Floating accent card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-6 -right-6 bg-charcoal text-cream p-6 shadow-2xl hidden sm:block"
            >
              <p className="font-serif text-4xl font-bold text-gold-light">37</p>
              <p className="text-sm uppercase tracking-widest text-cream/70">Years of</p>
              <p className="text-sm uppercase tracking-widest text-cream/70">Excellence</p>
            </motion.div>

            {/* Decorative frame */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-gold-light/40 hidden sm:block" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-gold uppercase tracking-[0.3em] text-xs font-semibold mb-4">
              Our Story
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-warm-brown font-bold mb-6 leading-tight">
              A Legacy of{' '}
              <span className="text-gold">Culinary</span>{' '}
              Excellence
            </h2>

            <div className="elegant-divider mb-8">
              <svg width="16" height="16" viewBox="0 0 20 20" className="text-gold-light shrink-0">
                <path d="M10 0L12.5 7.5L20 10L12.5 12.5L10 20L7.5 12.5L0 10L7.5 7.5Z" fill="currentColor" />
              </svg>
            </div>

            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Founded in 1987 by Chef Antoine Moreau, La Maison Dorée has been a beacon of
              culinary artistry for over three decades. Our philosophy is rooted in the belief
              that extraordinary dining begins with the finest ingredients, treated with respect
              and transformed with passion.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Every dish that leaves our kitchen tells a story — of seasonal harvests, local
              partnerships with farmers and fishermen, and a relentless pursuit of perfection.
              From our hand-selected wines to our house-made desserts, each element has been
              carefully curated to create an unforgettable experience.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  className="text-center"
                >
                  <stat.icon className="w-6 h-6 text-gold mx-auto mb-2" />
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-warm-brown">
                    {stat.value}
                  </p>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mt-1">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
