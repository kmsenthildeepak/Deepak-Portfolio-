import React from 'react';
import { ArrowUpRight, ExternalLink, Github, Smartphone } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectCardVisualProps {
  project: ProjectItem;
  isSettled: boolean;
  onSelect: (project: ProjectItem) => void;
}

export const ProjectCardVisual: React.FC<ProjectCardVisualProps> = ({
  project,
  isSettled,
  onSelect,
}) => {
  const isKarmaLearn = project.id === 'karmalearn';

  return (
    <article
      onClick={() => isSettled && onSelect(project)}
      onKeyDown={(e) => {
        if (!isSettled) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      role="button"
      tabIndex={isSettled ? 0 : -1}
      aria-label={`${project.number} ${project.title} — Open project details`}
      className={`theme-surface group relative flex h-[215px] sm:h-[225px] w-full flex-col overflow-hidden rounded-[18px] border border-[var(--border-strong)] bg-[var(--bg-secondary)] text-left shadow-[var(--card-shadow)] transition-[border-color,box-shadow] duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
        isSettled ? 'cursor-pointer hover:border-[var(--accent)]' : 'pointer-events-none select-none'
      }`}
    >
      {/* Full-bleed compact visual layer (Poster or Clean Typographic Stage) */}
      {project.poster ? (
        <>
          <img
            src={project.poster}
            alt={`${project.title} preview poster`}
            draggable={false}
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/35" />
        </>
      ) : (
        <div className="absolute inset-0 bg-[var(--bg-elevated)]">
          <div
            className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full blur-3xl opacity-25"
            style={{ background: 'var(--accent)' }}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
        </div>
      )}

      {/* Top Row: Compact Number/Category Pill + Arrow Icon */}
      <div className="relative z-10 flex items-center justify-between gap-2 p-3 sm:p-3.5">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono-code text-[10px] font-semibold uppercase tracking-wider backdrop-blur-md ${
            project.poster
              ? 'border border-white/15 bg-black/70 text-white'
              : 'border border-[var(--border-strong)] bg-[var(--bg-secondary)]/90 text-[var(--text-primary)]'
          }`}
        >
          <span className="text-[var(--accent)]">{project.number}</span>
          <span className="opacity-45">•</span>
          <span className="truncate max-w-[165px]">{project.category}</span>
        </span>

        <span
          aria-hidden="true"
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-ink)] ${
            project.poster
              ? 'border-white/25 bg-black/60 text-white'
              : 'border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--text-primary)]'
          }`}
        >
          {!project.poster && !isKarmaLearn ? (
            <Smartphone className="h-3.5 w-3.5" />
          ) : (
            <ArrowUpRight className="h-3.5 w-3.5" />
          )}
        </span>
      </div>

      {/* Bottom Compact Info Overlay */}
      <div className="relative z-10 mt-auto p-3 sm:p-3.5 space-y-2">
        <div>
          <h3
            className={`font-display text-xl sm:text-[1.4rem] font-bold leading-[0.95] transition-colors duration-200 group-hover:text-[var(--accent)] ${
              project.poster ? 'text-white' : 'text-[var(--text-primary)]'
            }`}
          >
            {project.title}
          </h3>
          <p
            className={`mt-1 line-clamp-1 text-[11px] leading-snug ${
              project.poster ? 'text-white/75' : 'text-[var(--text-secondary)]'
            }`}
          >
            {project.description}
          </p>
        </div>

        {/* Compact Tech Chips & Quick Action Links */}
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <div className="flex flex-wrap items-center gap-1 overflow-hidden">
            {project.technologies.slice(0, project.links.length > 0 ? 2 : 3).map((tech) => (
              <span
                key={tech}
                className={`rounded-md px-1.5 py-0.5 font-mono-code text-[9.5px] font-medium ${
                  project.poster
                    ? 'border border-white/15 bg-black/65 text-white/90 backdrop-blur-sm'
                    : 'border border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--text-primary)]'
                }`}
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > (project.links.length > 0 ? 2 : 3) && (
              <span
                className={`rounded-md px-1 py-0.5 font-mono-code text-[9.5px] ${
                  project.poster ? 'text-white/70' : 'text-[var(--text-muted)]'
                }`}
              >
                +{project.technologies.length - (project.links.length > 0 ? 2 : 3)}
              </span>
            )}
          </div>

          {project.links.length > 0 && (
            <div className="flex shrink-0 items-center gap-1">
              {project.links.slice(0, 2).map((link) => {
                const isGitHub = link.url.includes('github.com');
                const shortLabel = link.label.includes('Release')
                  ? 'Release'
                  : isGitHub
                    ? 'GitHub'
                    : link.label.includes('Application')
                      ? 'App'
                      : 'Live';
                return (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`${project.title} — ${link.label}`}
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold transition-opacity hover:opacity-85 ${
                      link.variant === 'primary'
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                        : project.poster
                          ? 'border border-white/25 bg-black/70 text-white'
                          : 'border border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--text-primary)]'
                    }`}
                  >
                    {isGitHub ? (
                      <Github className="h-2.5 w-2.5 shrink-0" />
                    ) : (
                      <ExternalLink className="h-2.5 w-2.5 shrink-0" />
                    )}
                    <span>{shortLabel}</span>
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
