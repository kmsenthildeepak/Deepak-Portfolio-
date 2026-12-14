import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface PersistentPhotoStageProps {
  activeSection: string;
}

/**
 * Coordinated persistent visual frame for Desktop (lg+):
 * - Home: Centered PHOTO 1 (Outdoor portrait) between JAVA FULL STACK and DEVELOPER
 * - About: Smoothly glides + rotates to right column, swapping PHOTO 1 -> PHOTO 2 (Formal coat suit)
 * - Experience: Maintains right-column visual anchor, swapping PHOTO 2 -> PHOTO 1 (Outdoor portrait)
 * - Projects: Smoothly scales down & exits as the Projects showcase takes over
 */
export const PersistentPhotoStage: React.FC<PersistentPhotoStageProps> = ({ activeSection }) => {
  const frameRef = useRef<HTMLDivElement>(null);
  const photo1LayerRef = useRef<HTMLDivElement>(null);
  const photo2LayerRef = useRef<HTMLDivElement>(null);
  const photo1ReturnLayerRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const frame = frameRef.current;
      const homeSlot = document.querySelector<HTMLElement>('[data-photo-slot="home"]');
      const aboutSlot = document.querySelector<HTMLElement>('[data-photo-slot="about"]');
      const expSlot = document.querySelector<HTMLElement>('[data-photo-slot="experience"]');
      const projectsSection = document.querySelector<HTMLElement>('#projects');

      if (!frame || !homeSlot || !aboutSlot || !expSlot || !projectsSection) return;

      const syncTimeline = () => {
        const scrollY = window.scrollY;
        const absRect = (el: HTMLElement) => {
          const r = el.getBoundingClientRect();
          return {
            x: r.left,
            y: r.top + scrollY,
            width: r.width,
            height: r.height,
          };
        };

        const hR = absRect(homeSlot);
        const aR = absRect(aboutSlot);
        const eR = absRect(expSlot);
        return { hR, aR, eR };
      };

      let coords = syncTimeline();

      // Master scroll-driven state machine (runs on every GSAP ticker / ScrollTrigger update)
      const updateStage = () => {
        const scrollY = window.scrollY;
        const vh = window.innerHeight;
        const { hR, aR, eR } = coords;

        const homeEl = document.getElementById('home');
        const aboutEl = document.getElementById('about');
        const expEl = document.getElementById('experience');
        if (!homeEl || !aboutEl || !expEl) return;

        // Normalized progress 0..1 from Home center to About center
        const homeCenter = homeEl.offsetTop;
        const aboutCenter = aboutEl.offsetTop - vh * 0.14;
        const expCenter = expEl.offsetTop - vh * 0.14;
        const projectsTarget = projectsSection.parentElement?.classList.contains('pin-spacer')
          ? projectsSection.parentElement
          : projectsSection;
        const projectsStart = projectsTarget.offsetTop - vh * 0.62;
        const projectsExitEnd = projectsTarget.offsetTop - vh * 0.12;

        const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
        const smooth = (t: number) => t * t * (3 - 2 * t);

        const pHomeToAbout = smooth(
          clamp01((scrollY - homeCenter) / Math.max(1, aboutCenter - homeCenter))
        );
        const pAboutToExp = smooth(
          clamp01((scrollY - aboutCenter) / Math.max(1, expCenter - aboutCenter))
        );
        const pExpToProjects = smooth(
          clamp01((scrollY - projectsStart) / Math.max(1, projectsExitEnd - projectsStart))
        );

        // Interpolate document-space rect across Home -> About -> Experience
        const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

        let docX = lerp(hR.x, aR.x, pHomeToAbout);
        let docY = lerp(hR.y, aR.y, pHomeToAbout);
        let w = lerp(hR.width, aR.width, pHomeToAbout);
        let h = lerp(hR.height, aR.height, pHomeToAbout);

        docX = lerp(docX, eR.x, pAboutToExp);
        docY = lerp(docY, eR.y, pAboutToExp);
        w = lerp(w, eR.width, pAboutToExp);
        h = lerp(h, eR.height, pAboutToExp);

        // Subtle signature Portavia tilt mid-transition (peaks at t=0.5)
        const tilt1 = reduced ? 0 : Math.sin(pHomeToAbout * Math.PI) * 6.5;
        const tilt2 = reduced ? 0 : Math.sin(pAboutToExp * Math.PI) * -5.5;
        const rotation = tilt1 + tilt2 - (reduced ? 0 : pExpToProjects * 8);

        const scale = reduced
          ? 1
          : 1 -
            Math.sin(pHomeToAbout * Math.PI) * 0.04 -
            Math.sin(pAboutToExp * Math.PI) * 0.04 -
            pExpToProjects * 0.16;

        const opacity = 1 - pExpToProjects;
        const exitLift = reduced ? 0 : pExpToProjects * -46;

        gsap.set(frame, {
          x: docX,
          y: docY - scrollY + exitLift,
          width: w,
          height: h,
          rotation,
          scale,
          opacity,
          pointerEvents: opacity > 0.15 ? 'auto' : 'none',
          visibility: opacity <= 0.01 ? 'hidden' : 'visible',
        });

        // Photo 1 -> Photo 2 clip-path wipe & zoom (pHomeToAbout: 0.18 -> 0.82)
        const swapToSuit = smooth(clamp01((pHomeToAbout - 0.15) / 0.65));
        if (photo2LayerRef.current) {
          const insetTop = (1 - swapToSuit) * 100;
          gsap.set(photo2LayerRef.current, {
            clipPath: `inset(${insetTop}% 0% 0% 0% round 24px)`,
            scale: lerp(1.12, 1, swapToSuit),
            opacity: swapToSuit > 0.01 ? 1 : 0,
          });
        }

        // Photo 2 -> Photo 1 return wipe (pAboutToExp: 0.18 -> 0.82)
        const swapToThanjavur = smooth(clamp01((pAboutToExp - 0.15) / 0.65));
        if (photo1ReturnLayerRef.current) {
          const insetBottom = (1 - swapToThanjavur) * 100;
          gsap.set(photo1ReturnLayerRef.current, {
            clipPath: `inset(0% 0% ${insetBottom}% 0% round 24px)`,
            scale: lerp(1.12, 1, swapToThanjavur),
            opacity: swapToThanjavur > 0.01 ? 1 : 0,
          });
        }

        // Subtle parallax zoom on base Photo 1
        if (photo1LayerRef.current) {
          gsap.set(photo1LayerRef.current, {
            scale: 1 + pHomeToAbout * 0.06,
          });
        }

        // Badge rotation pulse
        if (badgeRef.current) {
          gsap.set(badgeRef.current, {
            rotation: (pHomeToAbout - pAboutToExp) * 18,
          });
        }
      };

      const onResize = () => {
        coords = syncTimeline();
        updateStage();
      };

      // Ensure fixed origin stays at 0,0 so x/y transforms map 1:1 to viewport coordinates
      gsap.set(frame, { left: 0, top: 0 });
      updateStage();

      const st = ScrollTrigger.create({
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: updateStage,
      });

      gsap.ticker.add(updateStage);
      window.addEventListener('resize', onResize);
      document.fonts?.ready?.then(onResize);
      const settleTimer = window.setTimeout(onResize, 350);

      return () => {
        st.kill();
        gsap.ticker.remove(updateStage);
        window.removeEventListener('resize', onResize);
        window.clearTimeout(settleTimer);
      };
    });

    return () => mm.revert();
  }, []);

  const badgeLabel =
    activeSection === 'about' ? 'CSE' : activeSection === 'experience' ? 'EXP' : 'Hi';

  return (
    <div
      ref={frameRef}
      aria-hidden="true"
      className="hidden lg:block fixed top-0 left-0 z-20 overflow-visible will-change-transform"
      style={{ transformOrigin: 'center center' }}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[26px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[var(--card-shadow)]">
        {/* Layer 1: PHOTO 1 — Outdoor Portrait (Home) */}
        <div ref={photo1LayerRef} className="absolute inset-0 h-full w-full will-change-transform">
          <img
            src={PROFILE.photos.outdoor}
            alt="Deepak S outdoor portrait"
            className="h-full w-full object-cover object-[50%_18%]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
        </div>

        {/* Layer 2: PHOTO 2 — Formal Coat Suit Portrait (About) */}
        <div
          ref={photo2LayerRef}
          className="absolute inset-0 h-full w-full will-change-transform"
          style={{ clipPath: 'inset(100% 0% 0% 0% round 24px)', opacity: 0 }}
        >
          <img
            src={PROFILE.photos.suit}
            alt="Deepak S in formal coat suit"
            className="h-full w-full object-cover object-[50%_18%]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
        </div>

        {/* Layer 3: PHOTO 1 Return — Outdoor Portrait (Experience) */}
        <div
          ref={photo1ReturnLayerRef}
          className="absolute inset-0 h-full w-full will-change-transform"
          style={{ clipPath: 'inset(0% 0% 100% 0% round 24px)', opacity: 0 }}
        >
          <img
            src={PROFILE.photos.outdoor}
            alt="Deepak S outdoor portrait"
            className="h-full w-full object-cover object-[50%_18%]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
        </div>
      </div>

      {/* Signature Portavia circular accent badge on bottom-left corner */}
      <div
        ref={badgeRef}
        className="absolute -bottom-5 -left-5 z-30 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] shadow-xl ring-4 ring-[var(--bg-primary)] transition-colors duration-300"
      >
        <span className="font-display normal-case text-2xl font-bold tracking-tight">
          {badgeLabel}
        </span>
      </div>
    </div>
  );
};
