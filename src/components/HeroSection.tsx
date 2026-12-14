import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Download, Github, Linkedin, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  preloaderDone: boolean;
  onExploreWork: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ preloaderDone, onExploreWork }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!preloaderDone) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.from('.hero-reveal-line', {
        yPercent: 115,
        opacity: 0,
        duration: 0.9,
        stagger: 0.09,
      }).from(
        '.hero-fade-up',
        {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
        },
        '-=0.55'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [preloaderDone]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-center pt-24 pb-12 sm:pt-28 sm:pb-16 px-4 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1380px]">
        {/* Top positioning micro-row */}
        <div className="hero-fade-up mb-5 sm:mb-8 flex flex-wrap items-center justify-between gap-2 sm:gap-3 border-b border-[var(--border-subtle)] pb-3 sm:pb-4">
          <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--text-secondary)]">
            <span className="inline-block h-2 w-2 rounded-full bg-[var(--accent)]" />
            <span>{PROFILE.roleEyebrow}</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono-code text-xs text-[var(--text-secondary)]">
            <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>{PROFILE.location}</span>
          </div>
        </div>

        {/* Portavia Split Hero Composition: Left Title | Center Photo 1 | Right Title */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left Typography Block */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end lg:text-right z-10">
            <div className="reveal-mask mb-2">
              <span className="hero-reveal-line inline-block font-display text-xl sm:text-2xl tracking-[0.06em] italic text-[var(--text-secondary)]">
                {PROFILE.name}
              </span>
            </div>
            <h1 className="font-display text-[3.4rem] sm:text-[4.6rem] lg:text-[4.5rem] xl:text-[5.5rem] font-bold text-[var(--text-primary)] leading-[0.88]">
              <span className="reveal-mask block">
                <span className="hero-reveal-line block">JAVA FULL</span>
              </span>
              <span className="reveal-mask block">
                <span className="hero-reveal-line block">STACK</span>
              </span>
            </h1>
          </div>

          {/* Center Persistent Photo Slot (Desktop) / Responsive Photo 1 (Mobile) */}
          <div className="lg:col-span-4 flex justify-center">
            {/* Desktop invisible anchor for PersistentPhotoStage */}
            <div
              data-photo-slot="home"
              className="hidden lg:block w-[280px] xl:w-[330px] aspect-[3/4] pointer-events-none"
            />

            {/* Mobile & Tablet inline Photo 1 */}
            <div className="lg:hidden relative w-full max-w-[320px]">
              <div className="overflow-hidden rounded-[24px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[var(--card-shadow)] aspect-[3/4]">
                <img
                  src={PROFILE.photos.outdoor}
                  alt="Deepak S outdoor portrait"
                  className="h-full w-full object-cover object-[50%_18%]"
                />
              </div>
              <div className="absolute -bottom-4 -left-2 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] shadow-xl ring-4 ring-[var(--bg-primary)]">
                <span className="font-display normal-case text-xl font-bold">Hi</span>
              </div>
            </div>
          </div>

          {/* Right Typography + Intro Block */}
          <div className="lg:col-span-4 flex flex-col items-start z-10">
            <h2 className="font-display text-[3.4rem] sm:text-[4.6rem] lg:text-[4.5rem] xl:text-[5.5rem] font-bold text-[var(--text-primary)] leading-[0.88]">
              <span className="reveal-mask block">
                <span className="hero-reveal-line block">{PROFILE.heroRight}</span>
              </span>
            </h2>
            <p className="hero-fade-up mt-4 max-w-sm text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              {PROFILE.heroIntro}
            </p>
            <p className="hero-fade-up mt-2 font-mono-code text-[11px] leading-relaxed text-[var(--text-muted)]">
              {PROFILE.secondaryPositioning}
            </p>
          </div>
        </div>

        {/* Hero Action Bar: Explore My Work + Download Resume + GitHub + LinkedIn */}
        <div className="hero-fade-up mt-8 sm:mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5 sm:pt-6">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onExploreWork}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-bold text-[var(--accent-ink)] transition-transform duration-300 hover:scale-[1.03] active:scale-95 cursor-pointer"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <a
              href={PROFILE.resumePdf}
              download="Deepak_S_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="theme-surface inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all duration-300 hover:border-[var(--text-primary)]"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Deepak S GitHub Profile"
              className="theme-surface inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-all duration-200 hover:border-[var(--border-strong)] hover:-translate-y-0.5"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Deepak S LinkedIn Profile"
              className="theme-surface inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-all duration-200 hover:border-[var(--border-strong)] hover:-translate-y-0.5"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
