import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Maximize2,
  X,
} from 'lucide-react';
import { CERTIFICATES, CertificateItem } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const CertificationsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const slideRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [modalCert, setModalCert] = useState<CertificateItem | null>(null);

  const total = CERTIFICATES.length;
  const activeCert = CERTIFICATES[currentIndex];

  const goTo = useCallback(
    (nextIndex: number) => {
      const wrapped = ((nextIndex % total) + total) % total;
      setCurrentIndex(wrapped);
    },
    [total]
  );

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.cert-header-animate', {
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

      gsap.from('.cert-carousel-shell', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.cert-carousel-shell',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Smooth transition when switching certificate slides
  useEffect(() => {
    if (!slideRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    gsap.fromTo(
      slideRef.current,
      { opacity: 0.25, y: 12, scale: 0.985 },
      { opacity: 1, y: 0, scale: 1, duration: 0.42, ease: 'power3.out', clearProps: 'transform' }
    );
  }, [currentIndex]);

  useEffect(() => {
    if (!modalCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalCert]);

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className="relative flex items-center pt-24 pb-16 sm:pt-24 sm:pb-20 lg:min-h-screen lg:pt-[80px] lg:pb-6 px-4 sm:px-8 lg:px-12"
    >
      <div className="mx-auto w-full max-w-[1260px]">
        {/* Header */}
        <div className="mb-5 lg:mb-5 xl:mb-7 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-4 xl:pb-5">
          <div>
            <div className="cert-header-animate mb-1.5 font-mono-code text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
              06 / VERIFIED CREDENTIALS
            </div>
            <h2 className="cert-header-animate font-display text-4xl sm:text-6xl lg:text-[3.35rem] xl:text-[4rem] font-bold text-[var(--text-primary)] leading-[0.92]">
              CERTIFICATIONS &amp; ACHIEVEMENTS
            </h2>
          </div>
          <p className="cert-header-animate max-w-md text-xs sm:text-[13px] xl:text-sm text-[var(--text-secondary)]">
            Official internship completion certificates and NPTEL Elite certification. Browse each
            certificate or click to enlarge and inspect the original PDF.
          </p>
        </div>

        {/* One-by-One Certificate Carousel */}
        <div
          className="cert-carousel-shell"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              goTo(currentIndex + 1);
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              goTo(currentIndex - 1);
            }
          }}
        >
          <article
            ref={slideRef}
            className="theme-surface grid grid-cols-1 lg:grid-cols-12 items-center gap-5 lg:gap-7 overflow-hidden rounded-[24px] border border-[var(--border-strong)] bg-[var(--bg-secondary)] p-4 sm:p-6 lg:p-5 xl:p-7 shadow-[var(--card-shadow)]"
          >
            {/* Left: Full Uncropped Certificate Preview */}
            <div className="lg:col-span-6">
              <button
                type="button"
                onClick={() => setModalCert(activeCert)}
                aria-label={`Enlarge ${activeCert.title} certificate`}
                className="group relative block w-full overflow-hidden rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 sm:p-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <div className="flex h-[240px] sm:h-[310px] lg:h-[320px] xl:h-[380px] w-full items-center justify-center">
                  <img
                    src={activeCert.image}
                    alt={`${activeCert.title} — ${activeCert.organization}`}
                    className="max-h-full max-w-full rounded-lg object-contain shadow-md transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-white backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)]">
                  <Maximize2 className="h-4 w-4" />
                </span>
              </button>
            </div>

            {/* Right: Certificate Metadata & Actions */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-wider text-[var(--accent)]">
                    <Award className="h-4 w-4" />
                    <span>{activeCert.organization}</span>
                  </div>
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono-code text-[11px] font-semibold text-[var(--text-secondary)]">
                    0{currentIndex + 1} / 0{total}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-2xl sm:text-4xl lg:text-[2.2rem] xl:text-[2.7rem] font-bold text-[var(--text-primary)] leading-[1.04]">
                  {activeCert.title}
                </h3>

                <div className="mt-4 space-y-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 text-xs sm:text-sm">
                  <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-2">
                    <span className="text-[var(--text-muted)]">Duration</span>
                    <span className="font-semibold text-[var(--text-primary)]">
                      {activeCert.duration}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[var(--text-muted)]">{activeCert.credentialLabel}</span>
                    <span className="font-mono-code text-xs font-semibold text-[var(--text-primary)]">
                      {activeCert.credentialValue}
                    </span>
                  </div>
                </div>

                {activeCert.highlights && (
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {activeCert.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-full bg-[var(--accent)]/15 border border-[var(--accent)]/35 px-3 py-1 font-mono-code text-[11px] font-semibold text-[var(--text-primary)]"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setModalCert(activeCert)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)] cursor-pointer"
                >
                  <Maximize2 className="h-4 w-4" />
                  <span>View Certificate</span>
                </button>
                <a
                  href={activeCert.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs sm:text-sm font-bold text-[var(--accent-ink)] transition-transform hover:scale-[1.02]"
                >
                  <FileText className="h-4 w-4" />
                  <span>Open Original PDF</span>
                </a>
              </div>
            </div>
          </article>

          {/* Carousel Controls & Position Indicators */}
          <div className="mt-4 flex items-center justify-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => goTo(currentIndex - 1)}
              aria-label="Previous certificate"
              className="theme-surface flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5">
              {CERTIFICATES.map((cert, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`View certificate ${idx + 1}: ${cert.title}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`rounded-full px-3 py-1 font-mono-code text-xs font-semibold transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => goTo(currentIndex + 1)}
              aria-label="Next certificate"
              className="theme-surface flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Click-to-enlarge Certificate Modal */}
      {modalCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setModalCert(null)}
        >
          <div
            className="theme-surface relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[28px] border border-[var(--border-strong)] bg-[var(--bg-primary)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] px-6 py-4 backdrop-blur-xl">
              <div>
                <p className="font-mono-code text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                  {modalCert.organization}
                </p>
                <h3
                  id="cert-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]"
                >
                  {modalCert.title}
                </h3>
              </div>
              <div className="flex items-center gap-2.5">
                <a
                  href={modalCert.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-bold text-[var(--accent-ink)] transition-transform hover:scale-[1.03]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Open Original PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => setModalCert(null)}
                  aria-label="Close certificate preview"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] cursor-pointer hover:scale-105"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-8 flex justify-center bg-[var(--bg-secondary)]">
              <img
                src={modalCert.image}
                alt={modalCert.title}
                className="max-h-[72vh] w-auto rounded-xl border border-[var(--border-subtle)] object-contain shadow-xl"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
