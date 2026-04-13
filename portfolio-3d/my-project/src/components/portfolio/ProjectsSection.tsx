'use client';

import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '@/lib/portfolio-data';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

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

      // Project cards stagger
      if (gridRef.current) {
        const cards = gridRef.current.querySelectorAll('.project-card');
        cards.forEach((card, i) => {
          gsap.fromTo(
            card,
            { y: 80, opacity: 0, rotateX: 5 },
            {
              y: 0,
              opacity: 1,
              rotateX: 0,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                toggleActions: 'play none none reverse',
              },
              delay: i * 0.1,
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="relative py-32 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <div ref={headingRef} className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-emerald-500 to-transparent" />
            <span className="text-sm font-mono text-emerald-500 tracking-wider uppercase">
              Selected Work
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Featured
            <br />
            <span className="bg-gradient-to-r from-emerald-500 to-amber-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
        </div>

        {/* Project grid */}
        <div ref={gridRef} className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              className="project-card group relative rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden cursor-pointer"
              style={{ perspective: '1000px' }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              whileHover={{
                y: -8,
                transition: { duration: 0.3 },
              }}
            >
              {/* Top gradient bar */}
              <div
                className="h-1 w-full"
                style={{
                  background: `linear-gradient(to right, ${project.color}, transparent)`,
                }}
              />

              <div className="p-8">
                {/* Project number & title */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span
                      className="text-xs font-mono tracking-wider"
                      style={{ color: project.color }}
                    >
                      0{i + 1}
                    </span>
                    <h3 className="text-2xl font-bold mt-1 group-hover:text-foreground transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <motion.div
                    className="p-2 rounded-full border border-border"
                    animate={{
                      rotate: hoveredIndex === i ? 45 : 0,
                      scale: hoveredIndex === i ? 1.1 : 1,
                      borderColor:
                        hoveredIndex === i ? project.color : undefined,
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <ArrowUpRight
                      className="w-4 h-4"
                      style={{
                        color:
                          hoveredIndex === i ? project.color : 'currentColor',
                      }}
                    />
                  </motion.div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs rounded-full border border-border/50 bg-muted/50 text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-4">
                  <a
                    href={project.link}
                    className="flex items-center gap-2 text-sm font-medium hover:gap-3 transition-all"
                    style={{ color: project.color }}
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                  <a
                    href={project.github}
                    className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    Source
                  </a>
                </div>
              </div>

              {/* Hover glow effect */}
              <motion.div
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${project.color}08, transparent 70%)`,
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
