'use client';

import Navbar from '@/components/restaurant/Navbar';
import Hero from '@/components/restaurant/Hero';
import About from '@/components/restaurant/About';
import MenuSection from '@/components/restaurant/MenuSection';
import Reservations from '@/components/restaurant/Reservations';
import Gallery from '@/components/restaurant/Gallery';
import Testimonials from '@/components/restaurant/Testimonials';
import Events from '@/components/restaurant/Events';
import Contact from '@/components/restaurant/Contact';
import Newsletter from '@/components/restaurant/Newsletter';
import Footer from '@/components/restaurant/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <MenuSection />
        <Reservations />
        <Gallery />
        <Testimonials />
        <Events />
        <Contact />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
