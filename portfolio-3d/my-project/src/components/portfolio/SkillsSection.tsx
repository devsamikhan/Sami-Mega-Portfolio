'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skills } from '@/lib/portfolio-data';

gsap.registerPlugin(ScrollTrigger);

interface SkillRingProps {
  name: string;
  level: number;
  icon: string;
  index: number;
  color: string;
}

function SkillRing({ name, level, icon, index, color }: SkillRingProps) {
  const ringRef = useRef<HTMLDivElement>(null);
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (level / 100) * circumference;

  return (
    <div className="skill-item flex flex-col items-center gap-3 group">
      <div ref={ringRef} className="relative w-28 h-28">
        {/* Background ring */}
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            className="text-muted/50"
          />
          {/* Progress ring */}
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: 'easeOut', delay: index * 0.1 }}
            viewport={{ once: true }}
            style={{
              filter: `drop-shadow(0 0 6px ${color}40)`,
            }}
          />
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl">{icon}</span>
          <motion.span
            className="text-sm font-bold mt-1"
            style={{ color }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: index * 0.1 + 0.5 }}
            viewport={{ once: true }}
          >
            {level}%
          </motion.span>
        </div>
      </div>

      <span className="text-xs text-center text-muted-foreground font-medium max-w-[100px] leading-tight group-hover:text-foreground transition-colors">
        {name}
      </span>
    </div>
  );
}

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const categories = [
    { key: 'frontend' as const, label: 'Frontend', color: '#10b981' },
    { key: 'backend' as const, label: 'Backend', color: '#f59e0b' },
    { key: 'tools' as const, label: 'Tools', color: '#8b5cf6' },
    { key: 'design' as const, label: 'Design', color: '#ec4899' },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="relative py-32 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <div ref={headingRef} className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-emerald-500 to-transparent" />
            <span className="text-sm font-mono text-emerald-500 tracking-wider uppercase">
              Expertise
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Skills &
            <br />
            <span className="bg-gradient-to-r from-emerald-500 to-amber-500 bg-clip-text text-transparent">
              Technologies
            </span>
          </h2>
        </div>

        {/* Skills by category */}
        <div ref={gridRef} className="space-y-12">
          {categories.map((category) => {
            const categorySkills = skills.filter(
              (s) => s.category === category.key
            );
            return (
              <motion.div
                key={category.key}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, margin: '-50px' }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  <h3 className="text-lg font-semibold">{category.label}</h3>
                  <div
                    className="flex-1 h-px opacity-20"
                    style={{ backgroundColor: category.color }}
                  />
                </div>

                <div className="flex flex-wrap justify-center sm:justify-start gap-8">
                  {categorySkills.map((skill, i) => (
                    <SkillRing
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      icon={skill.icon}
                      index={i}
                      color={category.color}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
