import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PROFILE } from '../data/portfolioData';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDone(true);
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onComplete();
        },
      });

      tl.fromTo(
        frameRef.current,
        { scale: 0.72, opacity: 0, borderRadius: '32px' },
        { scale: 1, opacity: 1, duration: 0.38, ease: 'power3.out' }
      )
        .fromTo(
          labelRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' },
          '-=0.18'
        )
        .to(frameRef.current, {
          scale: 1.16,
          opacity: 0,
          duration: 0.32,
          ease: 'power3.inOut',
          delay: 0.12,
        })
        .to(
          overlayRef.current,
          {
            opacity: 0,
            duration: 0.28,
            ease: 'power2.out',
          },
          '-=0.22'
        );
    }, overlayRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--bg-primary)]"
    >
      <div
        ref={frameRef}
        className="relative h-44 w-32 overflow-hidden rounded-2xl border border-[var(--border-strong)] shadow-2xl"
      >
        <img
          src={PROFILE.photos.outdoor}
          alt=""
          className="h-full w-full object-cover object-[50%_18%]"
        />
        <span className="absolute bottom-2 left-2 flex h-7 w-7 items-center justify-center rounded-full bg-[var(--accent)] text-[10px] font-bold text-[var(--accent-ink)]">
          Hi
        </span>
      </div>
      <div
        ref={labelRef}
        className="mt-4 font-mono-code text-[11px] uppercase tracking-[0.26em] text-[var(--text-secondary)]"
      >
        DEEPAK S — PORTFOLIO
      </div>
    </div>
  );
};
