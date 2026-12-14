import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  programming: <Code2 className="h-4 w-4 xl:h-5 xl:w-5" />,
  backend: <Server className="h-4 w-4 xl:h-5 xl:w-5" />,
  frontend: <Layout className="h-4 w-4 xl:h-5 xl:w-5" />,
  database: <Database className="h-4 w-4 xl:h-5 xl:w-5" />,
  'ai-ds': <BrainCircuit className="h-4 w-4 xl:h-5 xl:w-5" />,
  tools: <Wrench className="h-4 w-4 xl:h-5 xl:w-5" />,
};

export const SkillsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.skills-header-animate', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.from('.skill-card', {
        y: 34,
        opacity: 0,
        duration: 0.7,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.skills-grid',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.skill-progress-bar', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.95,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.skills-grid',
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative flex items-center pt-24 pb-16 sm:pt-24 sm:pb-20 lg:min-h-screen lg:pt-[76px] lg:pb-5 px-4 sm:px-8 lg:px-12"
    >
      <div className="mx-auto w-full max-w-[1380px]">
        {/* Header */}
        <div className="mb-6 lg:mb-4 xl:mb-5 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
          <div>
            <div className="skills-header-animate mb-1 font-mono-code text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
              05 / CAPABILITIES
            </div>
            <h2 className="skills-header-animate font-display text-4xl sm:text-6xl lg:text-[3.2rem] xl:text-[3.85rem] font-bold text-[var(--text-primary)] leading-[0.92]">
              TECHNICAL SKILLS
            </h2>
          </div>
          <p className="skills-header-animate max-w-md text-xs sm:text-[13px] xl:text-sm text-[var(--text-secondary)]">
            Full-stack Java engineering, Python AI &amp; NLP pipelines, relational databases, and
            modern developer tooling used across projects and internships.
          </p>
        </div>

        {/* 6 Animated Category Cards */}
        <div className="skills-grid grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-3 xl:gap-3.5">
          {SKILL_CATEGORIES.map((category) => (
            <article
              key={category.id}
              className="skill-card theme-surface group relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 sm:p-5 lg:p-3.5 xl:p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-8 w-8 xl:h-9 xl:w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent)] transition-colors duration-300 group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)]">
                    {CATEGORY_ICONS[category.id]}
                  </div>
                  <span className="font-display text-2xl font-bold text-[var(--text-muted)]/60">
                    {category.number}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-xl sm:text-2xl lg:text-[1.4rem] xl:text-[1.55rem] font-bold text-[var(--text-primary)] leading-tight">
                  {category.title}
                </h3>
                <p className="mt-1 text-xs leading-snug text-[var(--text-secondary)]">
                  {category.caption}
                </p>

                {/* Skill Chips */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-xs font-medium text-[var(--text-primary)] transition-all duration-200 group-hover:border-[var(--border-strong)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Clean animated structural indicator rail (no invented percentages) */}
              <div className="mt-3 pt-2 border-t border-[var(--border-subtle)]">
                <div className="flex items-center justify-between font-mono-code text-[10px] uppercase tracking-widest text-[var(--text-muted)] mb-1.5">
                  <span>Stack Group</span>
                  <span>{category.skills.length} Technologies</span>
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                  <div className="skill-progress-bar h-full w-full rounded-full bg-[var(--accent)]" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
