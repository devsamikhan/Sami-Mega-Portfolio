'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  CalendarIcon,
  Clock,
  Users,
  CheckCircle2,
  Loader2,
} from 'lucide-react';

export default function Reservations() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    partySize: '',
    specialRequest: '',
  });

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Failed to make reservation');
        return;
      }

      setSuccess(true);
      setForm({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        partySize: '',
        specialRequest: '',
      });
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Generate available time slots
  const timeSlots = [
    '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
    '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00',
  ];

  // Min date is today
  const today = new Date().toISOString().split('T')[0];

  return (
    <section id="reservations" className="py-24 sm:py-32 bg-charcoal text-cream relative overflow-hidden">
      {/* Decorative bg */}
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
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gold uppercase tracking-[0.3em] text-xs font-semibold mb-4">
              Reservations
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold mb-6 leading-tight">
              Reserve Your{' '}
              <span className="text-gold">Perfect</span>{' '}
              Evening
            </h2>

            <div className="elegant-divider mb-8">
              <svg width="16" height="16" viewBox="0 0 20 20" className="text-gold-light shrink-0">
                <path d="M10 0L12.5 7.5L20 10L12.5 12.5L10 20L7.5 12.5L0 10L7.5 7.5Z" fill="currentColor" />
              </svg>
            </div>

            <p className="text-cream/70 text-lg leading-relaxed mb-10">
              Whether it&apos;s an intimate dinner for two or a grand celebration,
              we&apos;ll ensure every moment is special. Book your table and let us
              create an unforgettable dining experience.
            </p>

            {/* Info cards */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-white/5 rounded-lg border border-white/10">
                <CalendarIcon className="w-6 h-6 text-gold shrink-0" />
                <div>
                  <p className="font-semibold text-cream">Opening Hours</p>
                  <p className="text-cream/60 text-sm">Mon–Sat: 11:00 AM – 11:00 PM</p>
                  <p className="text-cream/60 text-sm">Sunday: 10:00 AM – 10:00 PM</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white/5 rounded-lg border border-white/10">
                <Clock className="w-6 h-6 text-gold shrink-0" />
                <div>
                  <p className="font-semibold text-cream">Dining Times</p>
                  <p className="text-cream/60 text-sm">Lunch: 11:00 AM – 2:30 PM</p>
                  <p className="text-cream/60 text-sm">Dinner: 5:00 PM – 10:00 PM</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white/5 rounded-lg border border-white/10">
                <Users className="w-6 h-6 text-gold shrink-0" />
                <div>
                  <p className="font-semibold text-cream">Party Size</p>
                  <p className="text-cream/60 text-sm">1–20 guests • Private dining available</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {success ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16 px-8 bg-white/5 rounded-lg border border-gold/20"
              >
                <CheckCircle2 className="w-16 h-16 text-gold mx-auto mb-6" />
                <h3 className="font-serif text-2xl font-bold mb-3">Reservation Confirmed!</h3>
                <p className="text-cream/70 mb-6">
                  Thank you! We&apos;ve received your reservation. A confirmation email
                  will be sent shortly.
                </p>
                <Button
                  onClick={() => setSuccess(false)}
                  variant="outline"
                  className="border-gold text-gold hover:bg-gold/10"
                >
                  Make Another Reservation
                </Button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 p-8 space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-cream/80 text-sm">
                      Full Name *
                    </Label>
                    <Input
                      id="name"
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="John Doe"
                      required
                      className="bg-white/5 border-white/10 text-cream placeholder:text-cream/30 focus:border-gold"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-cream/80 text-sm">
                      Email *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="john@example.com"
                      required
                      className="bg-white/5 border-white/10 text-cream placeholder:text-cream/30 focus:border-gold"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-cream/80 text-sm">
                    Phone Number *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="+1 (123) 456-7890"
                    required
                    className="bg-white/5 border-white/10 text-cream placeholder:text-cream/30 focus:border-gold"
                  />
                </div>

                <div className="grid sm:grid-cols-3 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="date" className="text-cream/80 text-sm">
                      Date *
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      min={today}
                      value={form.date}
                      onChange={(e) => handleChange('date', e.target.value)}
                      required
                      className="bg-white/5 border-white/10 text-cream focus:border-gold [color-scheme:dark]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-cream/80 text-sm">Time *</Label>
                    <Select
                      value={form.time}
                      onValueChange={(val) => handleChange('time', val)}
                    >
                      <SelectTrigger className="bg-white/5 border-white/10 text-cream">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent className="bg-charcoal border-white/10">
                        {timeSlots.map((slot) => (
                          <SelectItem key={slot} value={slot} className="text-cream focus:bg-gold/20 focus:text-gold">
                            {slot}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-cream/80 text-sm">Party Size *</Label>
                    <Select
                      value={form.partySize}
                      onValueChange={(val) => handleChange('partySize', val)}
                    >
                      <SelectTrigger className="bg-white/5 border-white/10 text-cream">
                        <SelectValue placeholder="Guests" />
                      </SelectTrigger>
                      <SelectContent className="bg-charcoal border-white/10">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20].map((n) => (
                          <SelectItem key={n} value={String(n)} className="text-cream focus:bg-gold/20 focus:text-gold">
                            {n} {n === 1 ? 'Guest' : 'Guests'}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="request" className="text-cream/80 text-sm">
                    Special Requests
                  </Label>
                  <Textarea
                    id="request"
                    value={form.specialRequest}
                    onChange={(e) => handleChange('specialRequest', e.target.value)}
                    placeholder="Dietary requirements, celebrations, seating preferences..."
                    rows={3}
                    className="bg-white/5 border-white/10 text-cream placeholder:text-cream/30 focus:border-gold resize-none"
                  />
                </div>

                {error && (
                  <p className="text-red-400 text-sm">{error}</p>
                )}

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gold hover:bg-gold-light text-charcoal font-semibold py-5 text-base tracking-wide"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Reserving...
                    </>
                  ) : (
                    'Reserve a Table'
                  )}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
