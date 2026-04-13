'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personalInfo, experiences } from '@/lib/portfolio-data';
import { MapPin, Mail, Briefcase, Code2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const bioRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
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
            end: 'top 50%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Bio animation
      gsap.fromTo(
        bioRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: bioRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Details stagger
      if (detailsRef.current) {
        const items = detailsRef.current.querySelectorAll('.detail-item');
        gsap.fromTo(
          items,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: detailsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Timeline stagger
      if (timelineRef.current) {
        const items = timelineRef.current.querySelectorAll('.timeline-item');
        gsap.fromTo(
          items,
          { x: -30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-32 px-4"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <div ref={headingRef} className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-emerald-500 to-transparent" />
            <span className="text-sm font-mono text-emerald-500 tracking-wider uppercase">
              About Me
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Crafting Digital
            <br />
            <span className="bg-gradient-to-r from-emerald-500 to-amber-500 bg-clip-text text-transparent">
              Experiences
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Left column: Bio */}
          <div>
            <div ref={bioRef} className="mb-8">
              <p className="text-muted-foreground leading-relaxed text-lg">
                {personalInfo.bio}
              </p>
            </div>

            {/* Details */}
            <div ref={detailsRef} className="space-y-4">
              <div className="detail-item flex items-center gap-3 text-muted-foreground">
                <div className="p-2 rounded-lg bg-emerald-500/10">
                  <MapPin className="w-4 h-4 text-emerald-500" />
                </div>
                <span>{personalInfo.location}</span>
              </div>
              <div className="detail-item flex items-center gap-3 text-muted-foreground">
                <div className="p-2 rounded-lg bg-amber-500/10">
                  <Mail className="w-4 h-4 text-amber-500" />
                </div>
                <span>{personalInfo.email}</span>
              </div>
              <div className="detail-item flex items-center gap-3 text-muted-foreground">
                <div className="p-2 rounded-lg bg-pink-500/10">
                  <Briefcase className="w-4 h-4 text-pink-500" />
                </div>
                <span>5+ Years Experience</span>
              </div>
              <div className="detail-item flex items-center gap-3 text-muted-foreground">
                <div className="p-2 rounded-lg bg-violet-500/10">
                  <Code2 className="w-4 h-4 text-violet-500" />
                </div>
                <span>30+ Projects Delivered</span>
              </div>
            </div>
          </div>

          {/* Right column: Experience timeline */}
          <div ref={timelineRef}>
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-emerald-500" />
              Experience
            </h3>
            <div className="relative pl-8">
              {/* Vertical line */}
              <div className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-emerald-500 via-amber-500 to-pink-500" />

              {experiences.map((exp, i) => (
                <div key={i} className="timeline-item mb-8 relative">
                  {/* Timeline dot */}
                  <div
                    className="absolute -left-5 top-1.5 w-3 h-3 rounded-full border-2"
                    style={{
                      borderColor: i === 0 ? '#10b981' : i === 1 ? '#f59e0b' : '#ec4899',
                      backgroundColor:
                        i === 0
                          ? 'rgba(16, 185, 129, 0.2)'
                          : i === 1
                          ? 'rgba(245, 158, 11, 0.2)'
                          : 'rgba(236, 72, 153, 0.2)',
                    }}
                  />
                  <div>
                    <span className="text-xs font-mono text-muted-foreground">
                      {exp.year}
                    </span>
                    <h4 className="text-base font-semibold mt-1">{exp.title}</h4>
                    <p className="text-sm text-emerald-500">{exp.company}</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
