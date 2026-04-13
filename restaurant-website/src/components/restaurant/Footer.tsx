'use client';

import { motion } from 'framer-motion';
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail, ArrowUp } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Reservations', href: '#reservations' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Events', href: '#events' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-charcoal text-cream relative">
      {/* Back to top */}
      <div className="flex justify-center -mt-5">
        <motion.button
          onClick={scrollToTop}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-10 h-10 rounded-full bg-gold text-charcoal flex items-center justify-center shadow-lg shadow-gold/20 hover:bg-gold-light transition-colors"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full border-2 border-gold-light flex items-center justify-center">
                <span className="font-serif text-gold-light text-lg font-bold">M</span>
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-cream">La Maison Dorée</h3>
                <p className="text-[10px] uppercase tracking-[0.3em] text-gold-light/80 -mt-1">
                  Fine Dining
                </p>
              </div>
            </div>
            <p className="text-cream/50 text-sm leading-relaxed mb-6">
              Where culinary artistry meets timeless elegance. Creating memorable dining
              experiences since 1987.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold/20 hover:text-gold transition-all"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-cream mb-4 uppercase tracking-wider text-sm">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-cream/50 hover:text-gold transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-cream mb-4 uppercase tracking-wider text-sm">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-cream/50 text-sm">
                <MapPin className="w-4 h-4 text-gold mt-0.5 shrink-0" />
                <span>123 Gourmet Boulevard<br />Manhattan, NY 10001</span>
              </li>
              <li className="flex items-center gap-2 text-cream/50 text-sm">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <span>(123) 456-7890</span>
              </li>
              <li className="flex items-center gap-2 text-cream/50 text-sm">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span>info@lamaisondoree.com</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold text-cream mb-4 uppercase tracking-wider text-sm">
              Hours
            </h4>
            <ul className="space-y-3 text-cream/50 text-sm">
              <li>
                <p className="text-cream/70 font-medium">Monday – Friday</p>
                <p>11:00 AM – 2:30 PM (Lunch)</p>
                <p>5:00 PM – 11:00 PM (Dinner)</p>
              </li>
              <li>
                <p className="text-cream/70 font-medium">Saturday</p>
                <p>10:00 AM – 11:00 PM</p>
              </li>
              <li>
                <p className="text-cream/70 font-medium">Sunday</p>
                <p>10:00 AM – 10:00 PM</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-cream/30 text-xs">
            © {new Date().getFullYear()} La Maison Dorée. All rights reserved.
          </p>
          <div className="flex gap-6 text-cream/30 text-xs">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gold transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
