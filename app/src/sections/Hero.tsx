import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Download, Moon, Sun } from 'lucide-react';
import { heroConfig } from '../config';

interface HeroProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const Hero = ({ theme, onToggleTheme }: HeroProps) => {
  const hasHeroContent = Boolean(heroConfig.decodeText) || heroConfig.navItems.length > 0;

  const heroRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const targetText = heroConfig.decodeText;
  const chars = heroConfig.decodeChars || 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const [displayText, setDisplayText] = useState(' '.repeat(targetText.length));

  useEffect(() => {
    if (!heroConfig.decodeText) {
      setDisplayText('');
      return;
    }

    let iteration = 0;
    const maxIterations = targetText.length * 8;

    const interval = window.setInterval(() => {
      setDisplayText(() =>
        targetText
          .split('')
          .map((_, index) => {
            if (index < iteration / 8) {
              return targetText[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('')
      );

      iteration += 1;

      if (iteration >= maxIterations) {
        window.clearInterval(interval);
        setDisplayText(targetText);
      }
    }, 38);

    return () => window.clearInterval(interval);
  }, [chars, targetText]);

  useEffect(() => {
    if (!hasHeroContent) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(navRef.current, { y: -16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' });

      gsap.fromTo(
        [titleRef.current, contentRef.current],
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, stagger: 0.12, ease: 'power2.out', delay: 0.18 }
      );
    }, heroRef);

    return () => ctx.revert();
  }, [hasHeroContent]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleResumeAccess = async () => {
    const resumeUrl = heroConfig.resumeUrl;

    window.open(resumeUrl, '_blank', 'noopener,noreferrer');

    try {
      const response = await fetch(resumeUrl);
      if (!response.ok) {
        throw new Error(`Resume fetch failed with status ${response.status}`);
      }

      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);

      const anchor = document.createElement('a');
      anchor.href = objectUrl;
      anchor.download = 'Rahul-Atram-Resume.pdf';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);

      URL.revokeObjectURL(objectUrl);
    } catch {
      const fallbackAnchor = document.createElement('a');
      fallbackAnchor.href = resumeUrl;
      fallbackAnchor.download = 'Rahul-Atram-Resume.pdf';
      document.body.appendChild(fallbackAnchor);
      fallbackAnchor.click();
      document.body.removeChild(fallbackAnchor);
    }
  };

  if (!hasHeroContent) {
    return null;
  }

  return (
    <section id="home" ref={heroRef} className="section-shell min-h-screen overflow-hidden pt-28 md:pt-32" aria-labelledby="hero-title">
      <div className="pointer-events-none absolute inset-0">
        <img
          src="https://cdn.pixabay.com/photo/2024/11/22/06/38/handshake-9215561_1280.jpg"
          alt="Human and robot handshake representing collaboration between people and technology"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,12,14,0.62)_0%,rgba(12,12,14,0.68)_45%,rgba(12,12,14,0.8)_100%)]" />
        <div className="absolute inset-0 bg-grid-subtle opacity-35" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(110,231,183,0.16),transparent_55%)]" />
      </div>

      <nav
        ref={navRef}
        className="nav-shell fixed left-1/2 top-4 z-50 flex w-[min(96%,1120px)] -translate-x-1/2 items-center justify-between rounded-2xl px-3 py-2 md:px-4"
        aria-label="Primary"
      >
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          className="font-display rounded-lg px-3 py-2 text-sm"
          aria-label="Go to top"
        >
          {heroConfig.brandName}
        </button>

        <div className="scrollbar-none flex max-w-[56vw] items-center gap-1 overflow-x-auto px-2">
          {heroConfig.navItems.map((item) => (
            <button
              key={item.sectionId}
              type="button"
              onClick={() => scrollToSection(item.sectionId)}
              className="font-mono-custom whitespace-nowrap rounded-lg px-3 py-2 text-xs text-[var(--text-primary)]/90 hover:text-[var(--text-primary)]"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleResumeAccess}
            className="btn-secondary hidden md:inline-flex"
            aria-label="Download resume"
          >
            <Download className="mr-2 h-4 w-4" />
            {heroConfig.ctaResume}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)]"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <Sun
              className={`absolute h-4 w-4 transition-all duration-300 ${
                theme === 'light' ? 'rotate-0 scale-100 opacity-100' : '-rotate-45 scale-75 opacity-0'
              }`}
            />
            <Moon
              className={`absolute h-4 w-4 transition-all duration-300 ${
                theme === 'dark' ? 'rotate-0 scale-100 opacity-100' : 'rotate-45 scale-75 opacity-0'
              }`}
            />
          </button>
        </div>
      </nav>

      <div className="section-container relative z-10">
        <div className="mx-auto max-w-4xl pt-16 text-center md:pt-24">
          <div className="glass-card-strong rounded-3xl px-5 py-8 md:px-10 md:py-12">
            <p className="section-eyebrow">{heroConfig.introLabel}</p>

            <h1 id="hero-title" ref={titleRef} className="font-display text-5xl leading-[0.95] tracking-tight md:text-7xl">
              {displayText}
            </h1>

            <div ref={contentRef} className="mx-auto mt-8 max-w-3xl">
              <p className="font-mono-custom text-xs uppercase tracking-[0.18em] text-[var(--text-secondary)] md:text-sm">
                {heroConfig.subtitle}
              </p>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-primary)] md:text-lg">
                {heroConfig.tagline}
              </p>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[color:color-mix(in_srgb,var(--bg)_58%,transparent)] px-4 py-2">
                <span className="text-xs uppercase tracking-[0.14em] text-[var(--accent)]">Human × Technology</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                <span className="text-xs text-[var(--text-secondary)]">Collaborative Intelligence</span>
              </div>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <button type="button" onClick={() => scrollToSection(heroConfig.ctaPrimaryTarget)} className="btn-primary">
                  {heroConfig.ctaPrimary}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection(heroConfig.ctaSecondaryTarget)}
                  className="btn-secondary"
                >
                  {heroConfig.ctaSecondary}
                </button>
                <button type="button" onClick={handleResumeAccess} className="btn-secondary" aria-label="Download resume PDF">
                  <Download className="mr-2 h-4 w-4" />
                  {heroConfig.ctaResume}
                </button>
              </div>

              <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2">
                <span className="font-mono-custom text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  {heroConfig.availabilityLabel}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                <span className="text-sm text-[var(--text-secondary)]">{heroConfig.availabilityValue}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
