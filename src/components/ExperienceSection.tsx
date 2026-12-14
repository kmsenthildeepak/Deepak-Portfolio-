import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_INFO, EXPERIENCE_ITEMS, PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const ExperienceSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.exp-animate', {
        y: 34,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });

      gsap.from('.exp-mobile-photo', {
        clipPath: 'inset(0% 0% 100% 0% round 24px)',
        scale: 1.08,
        duration: 0.95,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.exp-mobile-photo',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative flex items-center pt-24 pb-16 sm:pt-24 sm:pb-20 lg:min-h-screen lg:pt-[82px] lg:pb-6 px-4 sm:px-8 lg:px-12"
    >
      <div className="mx-auto w-full max-w-[1380px]">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Internship Experience + Education Timeline */}
          <div className="lg:col-span-8 space-y-4 lg:space-y-3 xl:space-y-4">
            <div>
              <div className="exp-animate mb-1.5 font-mono-code text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
                03 / JOURNEY
              </div>
              <h2 className="exp-animate font-display text-4xl sm:text-6xl lg:text-[3.35rem] xl:text-[4rem] font-bold text-[var(--text-primary)] leading-[0.92]">
                EXPERIENCE &amp; EDUCATION
              </h2>
            </div>

            {/* Experience List */}
            <div className="space-y-3 lg:space-y-2.5 xl:space-y-3">
              {EXPERIENCE_ITEMS.map((item, idx) => (
                <article
                  key={item.id}
                  className="exp-animate theme-surface rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 sm:p-5 lg:p-4 xl:p-5 transition-all duration-300 hover:border-[var(--border-strong)]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-wider text-[var(--accent)]">
                        <Briefcase className="h-3.5 w-3.5" />
                        <span>0{idx + 1} — {item.badge}</span>
                      </div>
                      <h3 className="mt-1 font-display text-xl sm:text-2xl lg:text-[1.45rem] xl:text-[1.65rem] font-bold text-[var(--text-primary)] leading-tight">
                        {item.organization}
                      </h3>
                      <p className="mt-0.5 text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                        {item.role}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono-code text-[11px] text-[var(--text-secondary)]">
                      <Calendar className="h-3 w-3 text-[var(--accent)]" />
                      {item.duration}
                    </span>
                  </div>

                  <p className="mt-2.5 text-xs sm:text-[13px] xl:text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 font-mono-code text-[10.5px] text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            {/* Education Card */}
            <article
              id="education"
              className="exp-animate theme-surface rounded-[20px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4 sm:p-5 lg:p-4 xl:p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-wider text-[var(--accent)]">
                    <GraduationCap className="h-3.5 w-3.5" />
                    <span>EDUCATION</span>
                  </div>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl lg:text-[1.45rem] xl:text-[1.65rem] font-bold text-[var(--text-primary)] leading-tight">
                    {EDUCATION_INFO.institution}
                  </h3>
                  <p className="mt-0.5 text-xs sm:text-[13px] xl:text-sm font-medium text-[var(--text-secondary)]">
                    {EDUCATION_INFO.degree} in {EDUCATION_INFO.department}
                  </p>
                  <div className="mt-1 flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                    <MapPin className="h-3 w-3" />
                    <span>{EDUCATION_INFO.location}</span>
                  </div>
                </div>

                <div className="flex flex-col items-start sm:items-end gap-1.5">
                  <span className="rounded-full bg-[var(--accent)] px-3 py-0.5 font-mono-code text-[11px] font-bold text-[var(--accent-ink)]">
                    CGPA: {EDUCATION_INFO.cgpa}
                  </span>
                  <span className="font-mono-code text-[11px] text-[var(--text-secondary)]">
                    {EDUCATION_INFO.duration}
                  </span>
                </div>
              </div>
            </article>
          </div>

          {/* Right Column: Outdoor Portrait Return Anchor */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div
              data-photo-slot="experience"
              className="hidden lg:block w-[250px] xl:w-[300px] aspect-[3/4] pointer-events-none"
            />

            {/* Mobile & Tablet inline Outdoor Portrait return */}
            <div className="lg:hidden relative w-full max-w-[340px]">
              <div className="exp-mobile-photo overflow-hidden rounded-[24px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[var(--card-shadow)] aspect-[3/4]">
                <img
                  src={PROFILE.photos.outdoor}
                  alt="Deepak S outdoor portrait"
                  className="h-full w-full object-cover object-[50%_18%]"
                />
              </div>
              <div className="absolute -bottom-4 -left-2 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] shadow-xl ring-4 ring-[var(--bg-primary)]">
                <span className="font-display text-lg font-bold">EXP</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
