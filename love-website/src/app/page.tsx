'use client';

import { useState } from 'react';
import LoveMeter from '@/components/love-meter';
import RosePetals from '@/components/rose-petals';
import FloatingHearts from '@/components/floating-hearts';
import HeartBurst from '@/components/heart-burst';
import HeroSection from '@/components/hero-section';
import LoveLetterSection from '@/components/love-letter-section';
import FunStats from '@/components/fun-stats';
import ReasonsSection from '@/components/reasons-section';
import MemoryGame from '@/components/memory-game';
import TimelineSection from '@/components/timeline-section';
import Magic8Ball from '@/components/magic-8ball';
import LoveQuiz from '@/components/love-quiz';
import StarryWishes from '@/components/starry-wishes';
import ScratchCard from '@/components/scratch-card';
import GiftBoxes from '@/components/gift-boxes';
import LoveCoupons from '@/components/love-coupons';
import ProposalSection from '@/components/proposal-section';
import FooterSection from '@/components/footer-section';
import CelebrationOverlay from '@/components/celebration-overlay';

export default function Home() {
  const [celebrating, setCelebrating] = useState(false);

  const handleYes = () => {
    setCelebrating(true);
    setTimeout(() => {
      const el = document.getElementById('proposal');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 200);
  };

  return (
    <main className="relative min-h-screen" style={{ background: '#1a0a0a' }} suppressHydrationWarning>
      {/* Fixed overlays */}
      <LoveMeter />
      <RosePetals />
      <FloatingHearts />
      <HeartBurst />

      {/* Page sections */}
      <HeroSection />

      <LoveLetterSection />

      <FunStats />

      <ReasonsSection />

      <MemoryGame />

      <TimelineSection />

      <Magic8Ball />

      <LoveQuiz />

      <StarryWishes />

      <ScratchCard />

      <GiftBoxes />

      <LoveCoupons />

      <ProposalSection onYes={handleYes} celebrating={celebrating} />

      <FooterSection />

      {/* Celebration overlay */}
      {celebrating && <CelebrationOverlay active={celebrating} />}
    </main>
  );
}
