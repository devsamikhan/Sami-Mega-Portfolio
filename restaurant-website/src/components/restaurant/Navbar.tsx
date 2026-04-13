'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#menu', label: 'Menu' },
  { href: '#reservations', label: 'Reserve' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#events', label: 'Events' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Detect active section
      const sections = navLinks.map(l => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 100) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-charcoal/95 backdrop-blur-md shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-full border-2 border-gold-light flex items-center justify-center bg-charcoal/80">
              <span className="font-serif text-gold-light text-lg font-bold">M</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="font-serif text-xl font-bold text-cream tracking-wide">
                La Maison Dorée
              </h1>
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold-light/80 -mt-1">
                Fine Dining
              </p>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className={`relative px-3 py-2 text-sm font-medium tracking-wide uppercase transition-colors duration-300 ${
                  activeSection === link.href.slice(1)
                    ? 'text-gold-light'
                    : scrolled
                    ? 'text-cream/80 hover:text-gold-light'
                    : 'text-cream/90 hover:text-gold-light'
                }`}
              >
                {link.label}
                {activeSection === link.href.slice(1) && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-light"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+11234567890"
              className="flex items-center gap-2 text-cream/80 hover:text-gold-light transition-colors text-sm"
            >
              <Phone className="w-4 h-4" />
              <span>(123) 456-7890</span>
            </a>
            <Button
              onClick={() => handleNavClick('#reservations')}
              className="bg-gold hover:bg-gold-light text-charcoal font-semibold px-6 tracking-wide"
            >
              Reserve a Table
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="text-cream hover:text-gold-light">
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 bg-charcoal border-gold/20 p-0">
              <div className="flex flex-col h-full pt-8">
                <div className="px-6 mb-8">
                  <h2 className="font-serif text-2xl text-cream">La Maison Dorée</h2>
                  <p className="text-xs uppercase tracking-[0.3em] text-gold-light/80">
                    Fine Dining Experience
                  </p>
                </div>
                <div className="flex-1 px-4">
                  {navLinks.map((link, i) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className={`block px-4 py-3 text-lg font-medium tracking-wide transition-colors rounded-lg ${
                        activeSection === link.href.slice(1)
                          ? 'text-gold-light bg-gold/10'
                          : 'text-cream/80 hover:text-gold-light hover:bg-white/5'
                      }`}
                    >
                      {link.label}
                    </motion.a>
                  ))}
                </div>
                <div className="px-6 py-6 border-t border-gold/20">
                  <Button
                    onClick={() => handleNavClick('#reservations')}
                    className="w-full bg-gold hover:bg-gold-light text-charcoal font-semibold"
                  >
                    Reserve a Table
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  );
}
