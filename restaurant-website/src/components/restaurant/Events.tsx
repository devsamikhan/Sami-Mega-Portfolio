'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Sparkles,
  Wine,
  Music,
  Users,
  Crown,
  Send,
  CheckCircle2,
  Loader2,
} from 'lucide-react';

const events = [
  {
    icon: Wine,
    title: 'Wine Tasting Evenings',
    description:
      'Join us every Friday for curated wine tasting experiences featuring rare vintages from around the world. Our sommelier guides you through pairings with artisanal cheeses and canapés.',
    schedule: 'Every Friday • 7:00 PM',
  },
  {
    icon: Music,
    title: 'Live Jazz Nights',
    description:
      'Experience the magic of live jazz while savoring our seasonal menu. From smooth saxophone melodies to upbeat piano trios, our live music nights create the perfect atmosphere.',
    schedule: 'Saturday • 8:00 PM – 11:00 PM',
  },
  {
    icon: Crown,
    title: 'Chef\'s Table Experience',
    description:
      'An exclusive behind-the-scenes dining experience for up to 8 guests. Watch as our chef prepares a bespoke 7-course tasting menu before your eyes, with wine pairings for each course.',
    schedule: 'By reservation only',
  },
  {
    icon: Sparkles,
    title: 'Seasonal Celebrations',
    description:
      'From holiday feasts to summer garden parties, our seasonal events transform the dining experience. Each celebration features a specially crafted menu inspired by the occasion.',
    schedule: 'Throughout the year',
  },
];

export default function Events() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    eventType: '',
    date: '',
    guests: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    // Simulate sending
    await new Promise((r) => setTimeout(r, 1500));
    setFormSuccess(true);
    setFormLoading(false);
  };

  return (
    <section id="events" className="py-24 sm:py-32 bg-charcoal text-cream relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #DAA520 1px, transparent 0)',
            backgroundSize: '30px 30px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold uppercase tracking-[0.3em] text-xs font-semibold mb-4">
            Events & Private Dining
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold mb-4">
            Unforgettable <span className="text-gold">Occasions</span>
          </h2>
          <div className="elegant-divider max-w-md mx-auto mb-6">
            <svg width="16" height="16" viewBox="0 0 20 20" className="text-gold-light shrink-0">
              <path d="M10 0L12.5 7.5L20 10L12.5 12.5L10 20L7.5 12.5L0 10L7.5 7.5Z" fill="currentColor" />
            </svg>
          </div>
          <p className="text-cream/70 max-w-2xl mx-auto">
            From intimate gatherings to grand celebrations, we create bespoke experiences
            tailored to your vision.
          </p>
        </motion.div>

        {/* Events Grid */}
        <div className="grid sm:grid-cols-2 gap-6 mb-16">
          {events.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-white/5 rounded-lg border border-white/10 p-6 hover:border-gold/30 hover:bg-white/[0.07] transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0 group-hover:bg-gold/20 transition-colors">
                  <event.icon className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold mb-2 group-hover:text-gold transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-sm text-cream/60 leading-relaxed mb-3">
                    {event.description}
                  </p>
                  <p className="text-xs text-gold uppercase tracking-wider font-medium">
                    {event.schedule}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Private Dining Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="text-center mb-10">
            <Users className="w-10 h-10 text-gold mx-auto mb-4" />
            <h3 className="font-serif text-2xl font-bold mb-2">
              Plan Your Private Event
            </h3>
            <p className="text-cream/60">
              Tell us about your event and our team will create a customized proposal.
            </p>
          </div>

          {formSuccess ? (
            <div className="max-w-lg mx-auto text-center py-12 bg-white/5 rounded-lg border border-gold/20">
              <CheckCircle2 className="w-16 h-16 text-gold mx-auto mb-4" />
              <h4 className="font-serif text-xl font-bold mb-2">Inquiry Received!</h4>
              <p className="text-cream/70">
                Our events team will contact you within 24 hours to discuss your event.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="max-w-2xl mx-auto bg-white/5 rounded-lg border border-white/10 p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label className="text-cream/80 text-sm">Your Name *</Label>
                  <Input
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Jane Smith"
                    required
                    className="bg-white/5 border-white/10 text-cream placeholder:text-cream/30 focus:border-gold"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-cream/80 text-sm">Email *</Label>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="jane@example.com"
                    required
                    className="bg-white/5 border-white/10 text-cream placeholder:text-cream/30 focus:border-gold"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-3 gap-5">
                <div className="space-y-2">
                  <Label className="text-cream/80 text-sm">Event Type</Label>
                  <Input
                    value={form.eventType}
                    onChange={(e) => setForm((prev) => ({ ...prev, eventType: e.target.value }))}
                    placeholder="Corporate, Wedding..."
                    className="bg-white/5 border-white/10 text-cream placeholder:text-cream/30 focus:border-gold"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-cream/80 text-sm">Preferred Date</Label>
                  <Input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
                    className="bg-white/5 border-white/10 text-cream focus:border-gold [color-scheme:dark]"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-cream/80 text-sm">Number of Guests</Label>
                  <Input
                    value={form.guests}
                    onChange={(e) => setForm((prev) => ({ ...prev, guests: e.target.value }))}
                    placeholder="e.g. 25"
                    className="bg-white/5 border-white/10 text-cream placeholder:text-cream/30 focus:border-gold"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-cream/80 text-sm">Tell us more</Label>
                <Textarea
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Share your vision for the event..."
                  rows={3}
                  className="bg-white/5 border-white/10 text-cream placeholder:text-cream/30 focus:border-gold resize-none"
                />
              </div>
              <Button
                type="submit"
                disabled={formLoading}
                className="w-full bg-gold hover:bg-gold-light text-charcoal font-semibold py-5"
              >
                {formLoading ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : (
                  <Send className="w-4 h-4 mr-2" />
                )}
                Send Inquiry
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
