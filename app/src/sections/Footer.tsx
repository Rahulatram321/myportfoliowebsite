import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Instagram, Linkedin, Mail, Phone } from 'lucide-react';
import { contactConfig, footerConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const hasFooterBrand = Boolean(footerConfig.brandName);

  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!hasFooterBrand) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.footer-reveal',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: 'power2.out',
          stagger: 0.06,
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, [hasFooterBrand]);

  const scrollToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const socialLinks = [
    { icon: Github, href: 'https://github.com/Rahulatram321', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/rahul-atram-3aa7022a7', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://www.instagram.com/rahulatram___/', label: 'Instagram' },
  ];

  if (!hasFooterBrand) {
    return null;
  }

  return (
    <footer ref={footerRef} className="section-shell pt-10" aria-label="Site footer">
      <div className="section-container">
        <div className="glass-card p-6 md:p-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-4">
            <div className="footer-reveal xl:col-span-2">
              <p className="font-display text-2xl">{footerConfig.brandName}</p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">{footerConfig.brandDescription}</p>

              <div className="mt-4 flex items-center gap-2">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--accent)]"
                    aria-label={label}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            <nav className="footer-reveal" aria-label="Footer quick links">
              <p className="font-mono-custom text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">{footerConfig.quickLinksTitle}</p>
              <ul className="mt-3 space-y-2">
                {footerConfig.quickLinks.map((link) => (
                  <li key={link.sectionId}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(link.sectionId)}
                      className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent)]"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="footer-reveal">
              <p className="font-mono-custom text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">Contact</p>
              <div className="mt-3 space-y-3 text-sm text-[var(--text-secondary)]">
                <a href={`mailto:${contactConfig.email}`} className="flex items-start gap-2 hover:text-[var(--accent)]">
                  <Mail className="mt-0.5 h-4 w-4" />
                  {contactConfig.email}
                </a>
                <a href={`tel:${contactConfig.phone}`} className="flex items-start gap-2 hover:text-[var(--accent)]">
                  <Phone className="mt-0.5 h-4 w-4" />
                  {contactConfig.phone}
                </a>
              </div>
            </div>
          </div>

          <div className="footer-reveal mt-8 flex flex-col gap-3 border-t border-[var(--border)] pt-5 md:flex-row md:items-center md:justify-between">
            <p className="text-xs text-[var(--text-muted)]">{footerConfig.copyrightText}</p>
            <div className="flex items-center gap-4">
              {footerConfig.bottomLinks.map((item) => (
                <button key={item} type="button" className="text-xs text-[var(--text-muted)] hover:text-[var(--text-secondary)]">
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

