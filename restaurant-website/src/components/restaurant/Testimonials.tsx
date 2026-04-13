'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, Send, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  createdAt: string;
}

const defaultReviews: Review[] = [
  {
    id: '1',
    name: 'Sarah Mitchell',
    rating: 5,
    comment: 'An absolutely extraordinary dining experience! The filet mignon was cooked to perfection, and the wine pairing was impeccable. The ambiance is romantic and sophisticated. We will definitely be returning for our anniversary.',
    createdAt: '2024-12-15',
  },
  {
    id: '2',
    name: 'James Rodriguez',
    rating: 5,
    comment: 'La Maison Dorée has become our go-to restaurant for special occasions. The tasting menu is a culinary journey that never disappoints. Chef Moreau and his team are true artists. The service is attentive without being intrusive.',
    createdAt: '2024-11-28',
  },
  {
    id: '3',
    name: 'Emily Chen',
    rating: 4,
    comment: 'The seafood risotto was divine — perfectly balanced flavors with the freshest ingredients. The dessert selection is heavenly. Only suggestion would be slightly larger portions, but the quality more than makes up for it.',
    createdAt: '2024-11-10',
  },
  {
    id: '4',
    name: 'Michael Thompson',
    rating: 5,
    comment: 'We hosted our corporate dinner here and the private dining room was exceptional. The staff accommodated all our dietary requirements seamlessly. The attention to detail from start to finish was remarkable.',
    createdAt: '2024-10-22',
  },
  {
    id: '5',
    name: 'Isabella Fontaine',
    rating: 5,
    comment: 'Having dined at Michelin-starred restaurants across Europe, I can confidently say La Maison Dorée stands among the finest. The chocolate fondant is a must-try — simply perfection on a plate.',
    createdAt: '2024-10-05',
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [reviews, setReviews] = useState<Review[]>(defaultReviews);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);
  const [selectedRating, setSelectedRating] = useState(0);
  const [form, setForm] = useState({ name: '', comment: '' });

  useEffect(() => {
    fetch('/api/reviews')
      .then((res) => res.json())
      .then((data) => {
        if (data.reviews && data.reviews.length > 0) {
          setReviews(data.reviews);
        }
      })
      .catch(() => {});
  }, []);

  const visibleReviews = 3;
  const maxIndex = Math.max(0, reviews.length - visibleReviews);

  const nextSlide = () => setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  const prevSlide = () => setCurrentIndex((prev) => Math.max(prev - 1, 0));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRating === 0) return;
    setFormLoading(true);

    try {
      await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, rating: selectedRating }),
      });
      setFormSuccess(true);
      setForm({ name: '', comment: '' });
      setSelectedRating(0);
    } catch {
      // Silently handle
    } finally {
      setFormLoading(false);
    }
  };

  const renderStars = (rating: number) => (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-4 h-4 ${
            star <= rating ? 'fill-gold text-gold' : 'text-muted-foreground/30'
          }`}
        />
      ))}
    </div>
  );

  return (
    <section id="reviews" className="py-24 sm:py-32 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-gold uppercase tracking-[0.3em] text-xs font-semibold mb-4">
            Testimonials
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold mb-4">
            What Our <span className="text-gold">Guests</span> Say
          </h2>
          <div className="elegant-divider max-w-md mx-auto mb-6">
            <svg width="16" height="16" viewBox="0 0 20 20" className="text-gold-light shrink-0">
              <path d="M10 0L12.5 7.5L20 10L12.5 12.5L10 20L7.5 12.5L0 10L7.5 7.5Z" fill="currentColor" />
            </svg>
          </div>
        </motion.div>

        {/* Reviews Carousel */}
        <div className="relative">
          <div className="overflow-hidden">
            <motion.div
              className="flex gap-6"
              animate={{ x: `-${currentIndex * (100 / visibleReviews)}%` }}
              transition={{ type: 'spring', stiffness: 200, damping: 30 }}
            >
              {reviews.map((review, i) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="min-w-[calc(100%/3)] px-3 shrink-0 hidden md:block"
                >
                  <div className="bg-card rounded-lg border border-border/50 p-6 h-full flex flex-col">
                    <Quote className="w-8 h-8 text-gold/30 mb-4 shrink-0" />
                    <p className="text-muted-foreground leading-relaxed flex-1 mb-6">
                      &ldquo;{review.comment}&rdquo;
                    </p>
                    <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                      <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                        <span className="font-serif text-gold font-bold">
                          {review.name.charAt(0)}
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{review.name}</p>
                        {renderStars(review.rating)}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
              {/* Mobile cards */}
              {reviews.map((review, i) => (
                <motion.div
                  key={`mobile-${review.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="min-w-full px-1 shrink-0 md:hidden"
                >
                  <div className="bg-card rounded-lg border border-border/50 p-6 h-full flex flex-col">
                    <Quote className="w-8 h-8 text-gold/30 mb-4 shrink-0" />
                    <p className="text-muted-foreground leading-relaxed flex-1 mb-6">
                      &ldquo;{review.comment}&rdquo;
                    </p>
                    <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                      <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                        <span className="font-serif text-gold font-bold">
                          {review.name.charAt(0)}
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{review.name}</p>
                        {renderStars(review.rating)}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Navigation */}
          {maxIndex > 0 && (
            <div className="flex justify-center gap-4 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={prevSlide}
                disabled={currentIndex === 0}
                className="border-gold/30 hover:bg-gold/10 hover:text-gold text-cream disabled:opacity-30"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <div className="flex items-center gap-2">
                {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === currentIndex ? 'bg-gold w-6' : 'bg-muted-foreground/30'
                    }`}
                  />
                ))}
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={nextSlide}
                disabled={currentIndex === maxIndex}
                className="border-gold/30 hover:bg-gold/10 hover:text-gold text-cream disabled:opacity-30"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          )}
        </div>

        {/* Write a Review Button */}
        <div className="text-center mt-12">
          <Button
            onClick={() => setShowForm(!showForm)}
            variant="outline"
            className="border-gold/30 text-gold hover:bg-gold/10 hover:border-gold"
          >
            <Send className="w-4 h-4 mr-2" />
            {showForm ? 'Hide Review Form' : 'Write a Review'}
          </Button>
        </div>

        {/* Review Form */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="max-w-lg mx-auto mt-8"
          >
            {formSuccess ? (
              <div className="text-center py-8 bg-card rounded-lg border border-border/50">
                <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-3" />
                <p className="font-semibold">Thank you for your review!</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Your review is pending approval and will appear shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-card rounded-lg border border-border/50 p-6 space-y-4"
              >
                <div className="space-y-2">
                  <Label>Name *</Label>
                  <Input
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Rating *</Label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setSelectedRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="p-1"
                      >
                        <Star
                          className={`w-7 h-7 transition-colors ${
                            star <= (hoverRating || selectedRating)
                              ? 'fill-gold text-gold'
                              : 'text-muted-foreground/30'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Your Review *</Label>
                  <Textarea
                    value={form.comment}
                    onChange={(e) => setForm((prev) => ({ ...prev, comment: e.target.value }))}
                    placeholder="Share your dining experience..."
                    rows={4}
                    required
                  />
                </div>
                <Button
                  type="submit"
                  disabled={formLoading || selectedRating === 0}
                  className="w-full bg-gold hover:bg-gold-light text-charcoal font-semibold"
                >
                  {formLoading ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : null}
                  Submit Review
                </Button>
              </form>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
}
