import React, { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certificates', label: 'Certificates' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <div className="w-full max-w-4xl pointer-events-auto">
        <nav
          aria-label="Primary Navigation"
          className={`theme-surface flex items-center justify-between gap-3 rounded-full border px-3 py-2 backdrop-blur-xl transition-all duration-300 ${
            scrolled
              ? 'border-[var(--border-strong)] bg-[var(--bg-glass)] shadow-lg'
              : 'border-[var(--border-subtle)] bg-[var(--bg-glass)]'
          }`}
        >
          {/* Left Avatar + Name */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="group flex items-center gap-2.5 rounded-full pr-2 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            aria-label="Go to Home"
          >
            <div className="h-9 w-9 overflow-hidden rounded-full border border-[var(--border-strong)]">
              <img
                src={PROFILE.photos.outdoor}
                alt="Deepak S avatar"
                className="h-full w-full object-cover object-[50%_18%] transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <span className="hidden sm:inline-block font-mono-code text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-primary)]">
              DEEPAK S
            </span>
          </button>

          {/* Center Nav Links (Desktop) */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'text-[var(--text-primary)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)]"
                      />
                    )}
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right Controls: Theme Toggle + Contact CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="theme-surface relative flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer transition-transform duration-300 active:scale-90"
            >
              <span
                className={`absolute transition-all duration-300 ${
                  theme === 'dark'
                    ? 'rotate-0 scale-100 opacity-100'
                    : 'rotate-90 scale-0 opacity-0'
                }`}
              >
                <Sun className="h-4 w-4" />
              </span>
              <span
                className={`absolute transition-all duration-300 ${
                  theme === 'light'
                    ? 'rotate-0 scale-100 opacity-100'
                    : '-rotate-90 scale-0 opacity-0'
                }`}
              >
                <Moon className="h-4 w-4" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="rounded-full bg-[var(--pill-bg)] px-4 py-2 text-[13px] font-semibold text-[var(--pill-ink)] transition-transform duration-200 hover:scale-[1.03] active:scale-95 cursor-pointer"
            >
              Contact
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] md:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="theme-surface mt-2 rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-glass)] p-4 backdrop-blur-xl shadow-2xl md:hidden">
            <ul className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleLinkClick(item.id)}
                      className={`w-full rounded-2xl px-4 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[var(--accent)] text-[var(--accent-ink)] font-semibold'
                          : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};
