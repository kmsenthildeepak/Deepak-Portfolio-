import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Sparkles,
  X,
} from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { ProjectsAtmosphere } from './ProjectsAtmosphere';
import { ProjectCardVisual } from './ProjectCardVisual';

gsap.registerPlugin(ScrollTrigger);

const TOTAL = PROJECTS.length;
const STAGGER_STEP = 0.068;
const FLIGHT_SPAN = 1 - STAGGER_STEP * (TOTAL - 1); // 0.728

// Desktop (lg+): 3 cards in first row, 2 cards centered in second row
const GRID_SLOT_CLASSES: string[] = [
  'lg:col-span-2',
  'lg:col-span-2',
  'lg:col-span-2',
  'lg:col-span-2 lg:col-start-2',
  'sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-[calc(50%-0.5rem)] lg:col-span-2 lg:col-start-4 lg:max-w-none lg:mx-0',
];

interface SlotOffset {
  dx: number;
  dy: number;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / Math.max(1e-5, edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function smootherstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / Math.max(1e-5, edge1 - edge0));
  return t * t * t * (t * (t * 6 - 15) + 10);
}

export const ProjectsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cardWrapperRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isSettled, setIsSettled] = useState(false);
  const [hasGlow, setHasGlow] = useState(false);

  const slotOffsetsRef = useRef<SlotOffset[]>(PROJECTS.map(() => ({ dx: 0, dy: 0 })));
  const stageBoundsRef = useRef({ width: 1140, height: 470 });
  const lastProgressRef = useRef(0);

  const measureSlots = useCallback(() => {
    const gridEl = gridRef.current;
    if (!gridEl) return;

    const gridW = gridEl.offsetWidth || 1140;
    const gridH = gridEl.offsetHeight || 470;
    stageBoundsRef.current = { width: gridW, height: gridH };

    const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
    const originX = gridW / 2;
    const originY = vw < 640 ? Math.min(gridH * 0.25, 210) : gridH * 0.45;

    slotOffsetsRef.current = cardWrapperRefs.current.map((el) => {
      if (!el) return { dx: 0, dy: 0 };
      const cx = el.offsetLeft + el.offsetWidth / 2;
      const cy = el.offsetTop + el.offsetHeight / 2;
      return {
        dx: originX - cx,
        dy: originY - cy,
      };
    });
  }, []);

  const clearCardTransforms = useCallback(() => {
    cardWrapperRefs.current.forEach((el) => {
      if (!el) return;
      el.style.transform = '';
      el.style.opacity = '1';
      el.style.visibility = 'visible';
      el.style.zIndex = '';
      el.style.willChange = 'auto';
    });
  }, []);

  /**
   * Pure deterministic progress -> 3D orbit -> compact grid transform function.
   * Timeline progress `0..1`:
   *   0.00 -> 0.78 : Staggered emergence from center -> 3D elliptical orbit -> peel-off into compact grid slots
   *   0.78 -> 1.00 : Settled dwell where all 5 compact cards are visible and interactive together
   * Scrubbing backwards (1 -> 0) reverses the exact sequence back to center convergence & disappearance.
   */
  const applyScrubProgress = useCallback(
    (rawProgress: number) => {
      const p = clamp01(rawProgress);
      lastProgressRef.current = p;

      // Map 0..0.78 into full 0..1 flight, holding 1.0 across 0.78..1.0 dwell zone
      const flightProgress = clamp01(p / 0.78);

      const settledNow = flightProgress >= 0.995;
      setIsSettled((prev) => (prev === settledNow ? prev : settledNow));
      const glowNow = p > 0.02;
      setHasGlow((prev) => (prev === glowNow ? prev : glowNow));

      if (settledNow) {
        clearCardTransforms();
        return;
      }

      const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
      const { width: gridW } = stageBoundsRef.current;

      const rx =
        vw < 640
          ? Math.min(gridW * 0.3, 120)
          : vw < 1024
            ? Math.min(gridW * 0.36, 250)
            : Math.min(gridW * 0.38, 410);
      const rzBack = vw < 640 ? 220 : vw < 1024 ? 360 : 480;
      const rzFront = vw < 640 ? 75 : vw < 1024 ? 130 : 185;
      const arcY = vw < 640 ? 16 : 26;
      const maxYaw = vw < 640 ? 28 : 42;

      cardWrapperRefs.current.forEach((el, index) => {
        if (!el) return;

        const offset = slotOffsetsRef.current[index] || { dx: 0, dy: 0 };
        const start = index * STAGGER_STEP;
        const u = clamp01((flightProgress - start) / FLIGHT_SPAN);

        // Completely invisible before this card's staggered emergence starts
        if (u <= 0.004) {
          el.style.willChange = 'transform, opacity';
          el.style.opacity = '0';
          el.style.visibility = 'hidden';
          el.style.transform = `translate3d(${offset.dx.toFixed(2)}px, ${offset.dy.toFixed(2)}px, -260px) scale(0.06)`;
          el.style.zIndex = '1';
          return;
        }

        // Phase A: Tight center cluster dispersion
        const clusterSpread = (index - (TOTAL - 1) / 2) * (vw < 640 ? 10 : 22);
        const clusterFade = 1 - smoothstep(0.1, 0.28, u);

        // Phase B: 3D circular/elliptical orbital sweep (deep rear -> left -> front -> right)
        const orbitT = smoothstep(0.06, 0.72, u);
        const theta = Math.PI + orbitT * (Math.PI * 1.42);
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);

        const orbitX = sinT * rx + clusterSpread * clusterFade;
        const orbitZ = cosT < 0 ? cosT * rzBack : cosT * rzFront;
        const orbitY = -cosT * arcY - 14 * (1 - orbitT);
        const orbitRotY = -sinT * maxYaw;
        const orbitRotX = cosT * 6;
        const orbitRotZ = sinT * -3;

        // Grow smoothly from tiny deep-center preview (0.06) to full card scale
        const scaleGrow = Math.pow(smoothstep(0.0, 0.62, u), 0.76);
        const orbitScale = 0.06 + 0.94 * scaleGrow;

        // Phase C: Continuous peel-off from orbit directly into compact CSS Grid position
        const landT = smootherstep(0.56, 1.0, u);

        const tx = lerp(offset.dx + orbitX, 0, landT);
        const ty = lerp(offset.dy + orbitY, 0, landT);
        const tz = lerp(orbitZ, 0, landT);
        const ry = lerp(orbitRotY, 0, landT);
        const rxRot = lerp(orbitRotX, 0, landT);
        const rzRot = lerp(orbitRotZ, 0, landT);
        const sc = lerp(orbitScale, 1, landT);

        const opacity = smoothstep(0.004, 0.14, u);
        const zIndex = Math.round(tz + 1000);

        el.style.visibility = 'visible';
        el.style.willChange = 'transform, opacity';
        el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, ${tz.toFixed(2)}px) rotateY(${ry.toFixed(2)}deg) rotateX(${rxRot.toFixed(2)}deg) rotateZ(${rzRot.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
      });
    },
    [clearCardTransforms]
  );

  // Reversible scrubbed ScrollTrigger timeline across desktop, tablet, and mobile
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const mm = gsap.matchMedia();

    // Respect prefers-reduced-motion: show compact showcase cleanly without orbit flight
    mm.add('(prefers-reduced-motion: reduce)', () => {
      setIsSettled(true);
      setHasGlow(true);
      clearCardTransforms();
    });

    // Desktop & Tablet (>= 640px): Pinned scrubbed ScrollTrigger timeline (fully reversible)
    mm.add('(min-width: 640px) and (prefers-reduced-motion: no-preference)', () => {
      measureSlots();
      applyScrubProgress(0);

      const scrubProxy = { progress: 0 };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top top',
          end: '+=165%',
          pin: true,
          pinSpacing: true,
          scrub: 0.55,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: () => {
            measureSlots();
            applyScrubProgress(scrubProxy.progress);
          },
        },
      });

      tl.to(scrubProxy, {
        progress: 1,
        duration: 1,
        ease: 'none',
        onUpdate: () => applyScrubProgress(scrubProxy.progress),
      });

      const onResize = () => {
        measureSlots();
        applyScrubProgress(lastProgressRef.current);
      };
      window.addEventListener('resize', onResize);

      return () => {
        window.removeEventListener('resize', onResize);
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    // Mobile (< 640px): Natural-scroll scrubbed ScrollTrigger (no viewport-trap pinning, still 100% reversible)
    mm.add('(max-width: 639px) and (prefers-reduced-motion: no-preference)', () => {
      measureSlots();
      applyScrubProgress(0);

      const scrubProxy = { progress: 0 };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top 78%',
          end: 'top 10%',
          scrub: 0.45,
          invalidateOnRefresh: true,
          onRefresh: () => {
            measureSlots();
            applyScrubProgress(scrubProxy.progress);
          },
        },
      });

      tl.to(scrubProxy, {
        progress: 1,
        duration: 1,
        ease: 'none',
        onUpdate: () => applyScrubProgress(scrubProxy.progress),
      });

      const onResize = () => {
        measureSlots();
        applyScrubProgress(lastProgressRef.current);
      };
      window.addEventListener('resize', onResize);

      return () => {
        window.removeEventListener('resize', onResize);
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    const onFontsReady = () => {
      measureSlots();
      ScrollTrigger.refresh();
      applyScrubProgress(lastProgressRef.current);
    };
    document.fonts?.ready?.then(onFontsReady);

    return () => {
      mm.revert();
    };
  }, [applyScrubProgress, clearCardTransforms, measureSlots]);

  // Escape key closes Project Details Modal
  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative sm:min-h-screen flex flex-col justify-center pt-20 pb-10 sm:pt-24 sm:pb-10 px-4 sm:px-8 lg:px-12 overflow-x-clip bg-[var(--bg-primary)]"
    >
      {/* Atmospheric particle & subtle bokeh background matching reference mood */}
      <ProjectsAtmosphere activeGlow={hasGlow} />

      <div className="relative z-10 mx-auto w-full max-w-[1160px]">
        {/* Compact Section Heading matching reference proportions */}
        <div className="mx-auto max-w-2xl text-center mb-6 sm:mb-7">
          <div className="mb-1.5 font-mono-code text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
            04 / SELECTED WORK
          </div>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-[4rem] font-bold text-[var(--text-primary)] leading-[0.9]">
            PROJECTS.
          </h2>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
            Full-stack systems, AI pipelines, and mobile applications — click any project card to
            explore details, stack, and live links.
          </p>

          <div className="mt-3 flex items-center justify-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)]/85 px-3.5 py-1 font-mono-code text-[10px] uppercase tracking-[0.16em] text-[var(--text-primary)] backdrop-blur-md">
              <Sparkles className="h-3 w-3 text-[var(--accent)]" />
              <span>05 Projects Showcase</span>
            </span>
          </div>
        </div>

        {/* Compact 5-Project Grid (3 on top row + 2 centered on bottom row on desktop) */}
        <div
          ref={gridRef}
          className="relative grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-6"
          style={{
            perspective: '1400px',
            transformStyle: 'preserve-3d',
          }}
        >
          {PROJECTS.map((project, index) => (
            <div
              key={project.id}
              ref={(el) => {
                cardWrapperRefs.current[index] = el;
              }}
              className={`relative ${GRID_SLOT_CLASSES[index] || 'lg:col-span-2'}`}
              style={{
                transformStyle: 'preserve-3d',
              }}
            >
              <ProjectCardVisual
                project={project}
                isSettled={isSettled}
                onSelect={setSelectedProject}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="theme-surface relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[28px] border border-[var(--border-strong)] bg-[var(--bg-primary)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-glass)] px-6 py-4 backdrop-blur-xl">
              <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                {selectedProject.number} — {selectedProject.category}
              </span>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] cursor-pointer transition-transform hover:scale-105"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {selectedProject.poster && (
                <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)]">
                  <img
                    src={selectedProject.poster}
                    alt={selectedProject.title}
                    className="w-full h-auto object-cover"
                  />
                </div>
              )}

              <div>
                <h3
                  id="project-modal-title"
                  className="font-display text-3xl sm:text-5xl font-bold text-[var(--text-primary)]"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  {selectedProject.description}
                </p>
              </div>

              {selectedProject.features.length > 0 && (
                <div>
                  <h4 className="mb-3 font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    Implemented Capabilities
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedProject.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="mb-3 font-mono-code text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1.5 font-mono-code text-xs text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {selectedProject.links.length > 0 && (
                <div className="flex flex-wrap gap-3 border-t border-[var(--border-subtle)] pt-5">
                  {selectedProject.links.map((link) => {
                    const isGitHub = link.url.includes('github.com');
                    return (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5 ${
                          link.variant === 'primary'
                            ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                            : 'border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                        }`}
                      >
                        {isGitHub ? (
                          <Github className="h-4 w-4" />
                        ) : (
                          <ExternalLink className="h-4 w-4" />
                        )}
                        <span>{link.label}</span>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
