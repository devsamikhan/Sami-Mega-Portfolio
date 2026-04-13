'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const info = [
  {
    icon: MapPin,
    title: 'Address',
    lines: ['123 Gourmet Boulevard', 'Manhattan, New York 10001'],
  },
  {
    icon: Phone,
    title: 'Phone',
    lines: ['(123) 456-7890', '(123) 456-7891'],
  },
  {
    icon: Mail,
    title: 'Email',
    lines: ['reservations@lamaisondoree.com', 'events@lamaisondoree.com'],
  },
  {
    icon: Clock,
    title: 'Hours',
    lines: [
      'Mon–Sat: 11:00 AM – 11:00 PM',
      'Sunday: 10:00 AM – 10:00 PM',
      'Happy Hour: 4:00 PM – 6:00 PM',
    ],
  },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="contact" className="py-24 sm:py-32 bg-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold uppercase tracking-[0.3em] text-xs font-semibold mb-4">
            Find Us
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold mb-4">
            Visit <span className="text-gold">La Maison Dorée</span>
          </h2>
          <div className="elegant-divider max-w-md mx-auto mb-6">
            <svg width="16" height="16" viewBox="0 0 20 20" className="text-gold-light shrink-0">
              <path d="M10 0L12.5 7.5L20 10L12.5 12.5L10 20L7.5 12.5L0 10L7.5 7.5Z" fill="currentColor" />
            </svg>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Located in the heart of Manhattan, our restaurant offers an exquisite dining
            experience in an elegant setting. We look forward to welcoming you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-lg overflow-hidden shadow-lg h-[400px] lg:h-full min-h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425878428698!3d40.74076794379132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259bf5c1654f3%3A0xc80f9cfce5383d5d!2sGoogle!5e0!3m2!1sen!2sus!4v1619524992238!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="La Maison Dorée location"
            />
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-8"
          >
            {info.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h3 className="font-semibold text-warm-brown mb-1">{item.title}</h3>
                  {item.lines.map((line, j) => (
                    <p key={j} className="text-muted-foreground text-sm">
                      {line}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* Directions hint */}
            <div className="mt-8 p-6 bg-charcoal text-cream rounded-lg">
              <h4 className="font-serif text-lg font-bold mb-3 text-gold">Getting Here</h4>
              <div className="space-y-2 text-sm text-cream/70">
                <p>
                  <span className="text-cream font-medium">By Subway:</span> Take the A, C, E
                  or B, D, F, M to 34th St–Herald Square. Walk 5 minutes west.
                </p>
                <p>
                  <span className="text-cream font-medium">By Car:</span> Valet parking
                  available at the restaurant entrance. Street parking and nearby garages also
                  accessible.
                </p>
                <p>
                  <span className="text-cream font-medium">By Taxi:</span> Our address is
                  easily accessible from all Manhattan locations. Approximate fare from
                  Times Square: $10–15.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
