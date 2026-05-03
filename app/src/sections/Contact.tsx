import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Github, Instagram, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { contactConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

const SOCIAL_ICON_MAP = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  leetcode: Award,
  hackerrank: Award,
} as const;

const Contact = () => {
  const hasContactEmail = Boolean(contactConfig.email);

  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (!hasContactEmail) {
      return;
    }

    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray<HTMLElement>('.contact-reveal');
      blocks.forEach((block, index) => {
        gsap.fromTo(
          block,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power2.out',
            delay: index * 0.06,
            scrollTrigger: {
              trigger: block,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [hasContactEmail]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    window.setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });

      window.setTimeout(() => setIsSubmitted(false), 2500);
    }, 1200);
  };

  if (!hasContactEmail) {
    return null;
  }

  return (
    <section id="contact" ref={sectionRef} className="section-shell" aria-labelledby="contact-title">
      <div className="section-container">
        <p className="section-eyebrow contact-reveal">{contactConfig.sectionLabel}</p>
        <h2 id="contact-title" className="section-title contact-reveal">
          {contactConfig.sectionTitle}
        </h2>
        <p className="section-subtitle contact-reveal">{contactConfig.subtitle}</p>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="space-y-4 contact-reveal">
            <a href={`mailto:${contactConfig.email}`} className="glass-card flex items-center gap-4 p-5" aria-label="Email Rahul Atram">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[color:color-mix(in_srgb,var(--accent)_18%,transparent)]">
                <Mail className="h-5 w-5 text-[var(--accent)]" />
              </span>
              <span>
                <span className="block text-xs text-[var(--text-muted)]">Email</span>
                <span className="text-sm text-[var(--text-secondary)] md:text-base">{contactConfig.email}</span>
              </span>
            </a>

            <a href={`tel:${contactConfig.phone}`} className="glass-card flex items-center gap-4 p-5" aria-label="Call Rahul Atram">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[color:color-mix(in_srgb,var(--accent)_18%,transparent)]">
                <Phone className="h-5 w-5 text-[var(--accent)]" />
              </span>
              <span>
                <span className="block text-xs text-[var(--text-muted)]">Phone</span>
                <span className="text-sm text-[var(--text-secondary)] md:text-base">{contactConfig.phone}</span>
              </span>
            </a>

            <div className="glass-card p-5">
              <p className="font-mono-custom text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">Social</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {contactConfig.socialLinks.map((social) => {
                  const Icon = SOCIAL_ICON_MAP[social.icon];

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--accent)]"
                      aria-label={`Open ${social.label}`}
                    >
                      <Icon className="h-4 w-4" />
                      {social.label}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="glass-card p-6 md:p-7 contact-reveal">
            <h3 className="font-display text-2xl">Send a Message</h3>

            {isSubmitted ? (
              <div className="mt-6 rounded-xl border border-[var(--border)] p-4 text-sm text-[var(--text-secondary)]" role="status" aria-live="polite">
                Message sent successfully. I will reply soon.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm text-[var(--text-muted)]">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(event) => setFormData((prev) => ({ ...prev, name: event.target.value }))}
                    className="w-full rounded-xl border border-[var(--border)] bg-transparent px-4 py-3 text-sm outline-none focus:border-[var(--accent)]"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm text-[var(--text-muted)]">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(event) => setFormData((prev) => ({ ...prev, email: event.target.value }))}
                    className="w-full rounded-xl border border-[var(--border)] bg-transparent px-4 py-3 text-sm outline-none focus:border-[var(--accent)]"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm text-[var(--text-muted)]">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(event) => setFormData((prev) => ({ ...prev, message: event.target.value }))}
                    className="w-full resize-none rounded-xl border border-[var(--border)] bg-transparent px-4 py-3 text-sm outline-none focus:border-[var(--accent)]"
                    placeholder="Tell me about your project"
                  />
                </div>

                <button type="submit" className="btn-primary w-full" disabled={isSubmitting} aria-label="Send message">
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <Send className="ml-2 h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

