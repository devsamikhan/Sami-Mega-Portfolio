'use client';

import { useState, useEffect, useCallback, useSyncExternalStore } from 'react';
import { isWebGLSupported } from '@/lib/webgl-detect';
import LoadingScreen from '@/components/portfolio/LoadingScreen';
import CustomCursor from '@/components/portfolio/CustomCursor';
import ScrollProgress from '@/components/portfolio/ScrollProgress';
import Navigation from '@/components/portfolio/Navigation';
import HeroSection from '@/components/portfolio/HeroSection';
import AboutSection from '@/components/portfolio/AboutSection';
import ProjectsSection from '@/components/portfolio/ProjectsSection';
import SkillsSection from '@/components/portfolio/SkillsSection';
import ContactSection from '@/components/portfolio/ContactSection';
import Footer from '@/components/portfolio/Footer';
import WebGLFallback from '@/components/portfolio/WebGLFallback';
import { useSmoothScroll } from '@/hooks/use-smooth-scroll';
import dynamic from 'next/dynamic';

// Lazy load 3D scene for performance
const Scene3D = dynamic(
  () => import('@/components/three/Scene3D'),
  { ssr: false }
);

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const webglSupported = useSyncExternalStore(
    () => () => {},
    () => isWebGLSupported(),
    () => true
  );
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);
  useSmoothScroll();

  // Track scroll progress via state to avoid ref-during-render issue
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollHeight > 0 ? scrollTop / scrollHeight : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseMove = useCallback((x: number, y: number) => {
    setMousePos({ x, y });
  }, []);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Loading screen */}
      {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}

      {/* 3D Background or Fallback */}
      {!isLoading && (
        webglSupported ? (
          <Scene3D
            mouseX={mousePos.x}
            mouseY={mousePos.y}
            scrollProgress={scrollProgress}
          />
        ) : (
          <WebGLFallback />
        )
      )}

      {/* UI Layer */}
      {!isLoading && (
        <div className="relative z-10 flex min-h-screen flex-col">
          <CustomCursor />
          <ScrollProgress />
          <Navigation />

          <main className="flex-1">
            <HeroSection onMouseMove={handleMouseMove} />
            <AboutSection />
            <ProjectsSection />
            <SkillsSection />
            <ContactSection />
          </main>

          <Footer />
        </div>
      )}
    </div>
  );
}
