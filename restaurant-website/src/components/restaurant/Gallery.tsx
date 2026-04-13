'use client';

import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

const galleryImages = [
  {
    src: '/images/hero-restaurant.png',
    alt: 'Restaurant interior with warm lighting',
    category: 'interior',
  },
  {
    src: '/images/food-steak.png',
    alt: 'Gourmet steak with rosemary garnish',
    category: 'dishes',
  },
  {
    src: '/images/food-pasta.png',
    alt: 'Seafood pasta with shrimp and mussels',
    category: 'dishes',
  },
  {
    src: '/images/food-dessert.png',
    alt: 'Chocolate dessert with gold leaf',
    category: 'dishes',
  },
  {
    src: '/images/restaurant-bar.png',
    alt: 'Elegant cocktail bar',
    category: 'interior',
  },
  {
    src: '/images/chef-cooking.png',
    alt: 'Chef preparing gourmet cuisine',
    category: 'kitchen',
  },
  {
    src: '/images/food-salmon.png',
    alt: 'Plated salmon with asparagus',
    category: 'dishes',
  },
  {
    src: '/images/food-cocktail.png',
    alt: 'Artisan cocktail with citrus garnish',
    category: 'drinks',
  },
  {
    src: '/images/food-bruschetta.png',
    alt: 'Italian bruschetta appetizer',
    category: 'dishes',
  },
];

const categories = ['all', 'interior', 'dishes', 'drinks', 'kitchen'];

export default function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered =
    activeFilter === 'all'
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeFilter);

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold uppercase tracking-[0.3em] text-xs font-semibold mb-4">
            Gallery
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold mb-4">
            Visual <span className="text-gold">Journey</span>
          </h2>
          <div className="elegant-divider max-w-md mx-auto mb-6">
            <svg width="16" height="16" viewBox="0 0 20 20" className="text-gold-light shrink-0">
              <path d="M10 0L12.5 7.5L20 10L12.5 12.5L10 20L7.5 12.5L0 10L7.5 7.5Z" fill="currentColor" />
            </svg>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Take a glimpse into the world of La Maison Dorée — from our elegant interiors to
            the artful dishes that grace our tables.
          </p>
        </motion.div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 text-sm uppercase tracking-wider rounded-full border transition-all ${
                activeFilter === cat
                  ? 'bg-charcoal text-gold-light border-gold'
                  : 'border-border text-muted-foreground hover:border-gold/50 hover:text-gold bg-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((img, i) => (
              <motion.div
                key={img.src}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className={`group relative overflow-hidden rounded-lg cursor-pointer ${
                  i === 0 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
                onClick={() => setLightbox(img.src)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                    i === 0 ? 'h-full min-h-[300px] md:min-h-[500px]' : 'h-48 sm:h-64'
                  }`}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-all duration-500 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform scale-75 group-hover:scale-100">
                    <div className="w-12 h-12 rounded-full bg-gold/90 flex items-center justify-center">
                      <ZoomIn className="w-5 h-5 text-charcoal" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal/95 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-6 right-6 text-cream/80 hover:text-gold transition-colors z-10"
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={lightbox}
              alt="Gallery image"
              className="max-w-full max-h-[85vh] object-contain rounded-lg"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
