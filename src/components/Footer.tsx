import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="theme-surface border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-12 px-4 sm:px-8 lg:px-12">
      <div className="mx-auto flex w-full max-w-[1380px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div>
          <div className="font-display text-4xl font-bold text-[var(--text-primary)]">
            {PROFILE.name}
          </div>
          <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
            {PROFILE.roleEyebrow} • {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm font-medium text-[var(--text-secondary)]">
          {['home', 'about', 'experience', 'projects', 'skills', 'certificates', 'contact'].map(
            (id) => (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                className="capitalize transition-colors hover:text-[var(--text-primary)] cursor-pointer"
              >
                {id}
              </button>
            )
          )}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email Deepak S"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--border-strong)]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] transition-transform hover:scale-105 cursor-pointer"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mx-auto mt-8 w-full max-w-[1380px] border-t border-[var(--border-subtle)] pt-6 flex flex-wrap items-center justify-between gap-2 font-mono-code text-[11px] text-[var(--text-muted)]">
        <span>© {new Date().getFullYear()} Deepak S. All rights reserved.</span>
        <span>Built with React, TypeScript, Tailwind CSS, GSAP &amp; Lenis</span>
      </div>
    </footer>
  );
};
