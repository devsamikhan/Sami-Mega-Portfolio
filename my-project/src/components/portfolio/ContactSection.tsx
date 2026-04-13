'use client';

import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalInfo } from '@/lib/portfolio-data';
import { Send, CheckCircle, Github, Linkedin, Twitter } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      if (formRef.current) {
        const fields = formRef.current.querySelectorAll('.form-field');
        gsap.fromTo(
          fields,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: formRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sending');

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setFormState('sent');
    setFormData({ name: '', email: '', message: '' });

    setTimeout(() => setFormState('idle'), 3000);
  };

  return (
    <section ref={sectionRef} id="contact" className="relative py-32 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <div ref={headingRef} className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-emerald-500 to-transparent" />
            <span className="text-sm font-mono text-emerald-500 tracking-wider uppercase">
              Get in Touch
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Let&apos;s Work
            <br />
            <span className="bg-gradient-to-r from-emerald-500 to-amber-500 bg-clip-text text-transparent">
              Together
            </span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg">
            Have a project in mind? I&apos;d love to hear about it. Send me a message and
            let&apos;s create something amazing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact form */}
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            <div className="form-field">
              <label className="block text-sm font-medium mb-2 text-foreground">
                Name
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl border border-border bg-card/50 backdrop-blur-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all"
                placeholder="Your name"
              />
            </div>

            <div className="form-field">
              <label className="block text-sm font-medium mb-2 text-foreground">
                Email
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl border border-border bg-card/50 backdrop-blur-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all"
                placeholder="your@email.com"
              />
            </div>

            <div className="form-field">
              <label className="block text-sm font-medium mb-2 text-foreground">
                Message
              </label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl border border-border bg-card/50 backdrop-blur-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            <div className="form-field">
              <motion.button
                type="submit"
                disabled={formState !== 'idle'}
                className="relative px-8 py-3 rounded-full bg-emerald-500 text-white font-medium text-sm hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                whileHover={{ scale: formState === 'idle' ? 1.05 : 1 }}
                whileTap={{ scale: formState === 'idle' ? 0.95 : 1 }}
              >
                {formState === 'idle' && (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
                {formState === 'sending' && (
                  <>
                    <motion.div
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                    />
                    Sending...
                  </>
                )}
                {formState === 'sent' && (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Message Sent!
                  </>
                )}
              </motion.button>
            </div>
          </form>

          {/* Contact info */}
          <div className="flex flex-col justify-center space-y-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Connect with me</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                I&apos;m always open to discussing new projects, creative ideas, or
                opportunities to be part of your vision.
              </p>
            </div>

            {/* Email */}
            <motion.div
              className="p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm"
              whileHover={{ y: -4, borderColor: 'rgba(16, 185, 129, 0.3)' }}
              transition={{ duration: 0.3 }}
            >
              <span className="text-sm text-muted-foreground mb-1 block">Email</span>
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-lg font-medium text-emerald-500 hover:text-emerald-400 transition-colors"
              >
                {personalInfo.email}
              </a>
            </motion.div>

            {/* Location */}
            <motion.div
              className="p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm"
              whileHover={{ y: -4, borderColor: 'rgba(245, 158, 11, 0.3)' }}
              transition={{ duration: 0.3 }}
            >
              <span className="text-sm text-muted-foreground mb-1 block">
                Location
              </span>
              <span className="text-lg font-medium">{personalInfo.location}</span>
            </motion.div>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {[
                { icon: Github, href: personalInfo.social.github, label: 'GitHub' },
                {
                  icon: Linkedin,
                  href: personalInfo.social.linkedin,
                  label: 'LinkedIn',
                },
                { icon: Twitter, href: personalInfo.social.twitter, label: 'Twitter' },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl border border-border hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={label}
                >
                  <Icon className="w-5 h-5 text-muted-foreground" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
