import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Copy, ExternalLink, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [topic, setTopic] = useState('Java Full Stack / Internship Opportunity');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-animate', {
        y: 32,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleMailtoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfolio] ${topic} — from ${name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name || 'Not provided'}\nEmail: ${senderEmail || 'Not provided'}\nTopic: ${topic}\n\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative flex items-center pt-24 pb-16 sm:pt-24 sm:pb-20 lg:min-h-screen lg:pt-[80px] lg:pb-6 px-4 sm:px-8 lg:px-12"
    >
      <div className="mx-auto w-full max-w-[1380px]">
        {/* Reference-matched 2-Column Split optimized for 100vh desktop */}
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Portrait + Direct Social Links */}
          <div className="contact-animate lg:col-span-5 flex flex-col gap-4">
            <div className="relative mx-auto lg:mx-0 w-full max-w-[260px] lg:max-w-[235px] xl:max-w-[285px]">
              <div className="overflow-hidden rounded-[22px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[var(--card-shadow)] aspect-[3/4]">
                <img
                  src={PROFILE.photos.suit}
                  alt="Deepak S portrait"
                  className="h-full w-full object-cover object-[50%_18%]"
                />
              </div>
              <div className="absolute -bottom-3 -left-3 flex h-12 w-12 xl:h-14 xl:w-14 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] shadow-xl ring-4 ring-[var(--bg-primary)]">
                <span className="font-display normal-case text-xl font-bold">Hi</span>
              </div>
            </div>

            <div className="theme-surface rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 xl:p-5 space-y-3">
              <div className="font-mono-code text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Direct Channels
              </div>

              <div className="flex items-center justify-between gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:underline truncate"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] cursor-pointer hover:border-[var(--border-strong)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[var(--accent)]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="theme-surface inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2.5 text-xs sm:text-sm font-semibold text-[var(--text-primary)] transition-all hover:border-[var(--border-strong)] hover:-translate-y-0.5"
                >
                  <Linkedin className="h-4 w-4 text-[var(--accent)]" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="theme-surface inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2.5 text-xs sm:text-sm font-semibold text-[var(--text-primary)] transition-all hover:border-[var(--border-strong)] hover:-translate-y-0.5"
                >
                  <Github className="h-4 w-4 text-[var(--accent)]" />
                  <span>GitHub</span>
                </a>
              </div>

              <a
                href={PROFILE.existingPortfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono-code text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Previous Portfolio Archive</span>
              </a>
            </div>
          </div>

          {/* Right Heading + Working Mailto Form */}
          <div className="contact-animate lg:col-span-7 flex flex-col justify-center">
            <div className="mb-1.5 font-mono-code text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
              07 / GET IN TOUCH
            </div>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-[3.5rem] xl:text-[4.4rem] font-bold text-[var(--text-primary)] leading-[0.9]">
              LET&apos;S CONNECT
            </h2>
            <p className="mt-2.5 max-w-xl text-xs sm:text-sm xl:text-base leading-relaxed text-[var(--text-secondary)]">
              Interested in collaborating, discussing software development, or exploring internship
              and career opportunities? Feel free to connect with me.
            </p>

            <form
              onSubmit={handleMailtoSubmit}
              className="theme-surface mt-5 space-y-3.5 rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 xl:p-6 shadow-[var(--card-shadow)]"
            >
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="mb-1.5 block font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Opportunity / Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                >
                  <option value="Java Full Stack / Internship Opportunity">
                    Java Full Stack / Internship Opportunity
                  </option>
                  <option value="Software Development Collaboration">
                    Software Development Collaboration
                  </option>
                  <option value="AI / Machine Learning Project">
                    AI / Machine Learning Project
                  </option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono-code text-[11px] uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  How Can We Collaborate?
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the role, project, or opportunity..."
                  className="w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="font-mono-code text-[11px] text-[var(--text-muted)]">
                  Opens your default mail client addressed to {PROFILE.email}
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--pill-bg)] px-6 py-3 text-sm font-bold text-[var(--pill-ink)] transition-transform duration-200 hover:scale-[1.03] active:scale-95 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>Send via Email</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
