import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_CONTENT, PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-animate', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });

      gsap.from('.about-mobile-photo', {
        clipPath: 'inset(100% 0% 0% 0% round 24px)',
        scale: 1.08,
        duration: 0.95,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-mobile-photo',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative flex min-h-screen items-center py-24 px-4 sm:px-8 lg:px-12"
    >
      <div className="mx-auto w-full max-w-[1380px]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Editorial Text & Factual Stats */}
          <div className="lg:col-span-7">
            <div className="about-animate mb-3 font-mono-code text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              02 / PROFILE
            </div>
            <h2 className="about-animate font-display text-5xl sm:text-7xl lg:text-[5.5rem] font-bold text-[var(--text-primary)]">
              {ABOUT_CONTENT.heading}
            </h2>

            <p className="about-animate mt-4 font-mono-code text-xs sm:text-sm text-[var(--text-secondary)]">
              {PROFILE.secondaryPositioning}
            </p>

            <div className="mt-7 space-y-4 max-w-2xl">
              {ABOUT_CONTENT.paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className="about-animate text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]"
                >
                  {text}
                </p>
              ))}
            </div>

            {/* Reference-style bold condensed numbers row using verified facts only */}
            <div className="about-animate mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[var(--border-subtle)] pt-8">
              {ABOUT_CONTENT.highlights.map((item) => (
                <div key={item.label}>
                  <div className="font-display text-4xl sm:text-5xl font-bold text-[var(--text-primary)]">
                    {item.value}
                  </div>
                  <div className="mt-1.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Formal Suit Portrait Anchor */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div
              data-photo-slot="about"
              className="hidden lg:block w-[290px] xl:w-[350px] aspect-[3/4] pointer-events-none"
            />

            {/* Mobile & Tablet inline Formal Suit Portrait */}
            <div className="lg:hidden relative w-full max-w-[350px]">
              <div className="about-mobile-photo overflow-hidden rounded-[24px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[var(--card-shadow)] aspect-[3/4]">
                <img
                  src={PROFILE.photos.suit}
                  alt="Deepak S in formal coat suit"
                  className="h-full w-full object-cover object-[50%_18%]"
                />
              </div>
              <div className="absolute -bottom-4 -left-2 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] shadow-xl ring-4 ring-[var(--bg-primary)]">
                <span className="font-display text-lg font-bold">CSE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
