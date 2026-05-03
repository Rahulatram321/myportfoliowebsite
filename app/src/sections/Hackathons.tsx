import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Trophy } from 'lucide-react';
import { hackathonsConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

const Hackathons = () => {
  const hasHackathons = hackathonsConfig.items.length > 0;

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!hasHackathons) {
      return;
    }

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.hackathon-card');

      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power2.out',
            delay: index * 0.05,
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [hasHackathons]);

  if (!hasHackathons) {
    return null;
  }

  return (
    <section id="hackathons" ref={sectionRef} className="section-shell" aria-labelledby="hackathons-title">
      <div className="section-container">
        <p className="section-eyebrow">{hackathonsConfig.sectionLabel}</p>
        <h2 id="hackathons-title" className="section-title">
          {hackathonsConfig.sectionTitle}
        </h2>
        <p className="section-subtitle">{hackathonsConfig.intro}</p>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {hackathonsConfig.items.map((item) => (
            <article key={item.id} className="hackathon-card glass-card p-6" aria-label={item.eventName}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl leading-tight">{item.eventName}</h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {item.host} · {item.location}
                  </p>
                </div>
                <span className="tag-chip">{item.date}</span>
              </div>

              <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <p className="font-mono-custom text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">Project</p>
                <p className="mt-1 font-display text-lg">{item.projectName}</p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{item.summary}</p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {item.techStack.map((tech) => (
                  <span key={`${item.id}-${tech}`} className="tag-chip">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2 text-sm text-[var(--text-secondary)]">
                <Trophy className="h-4 w-4 text-[var(--accent)]" />
                {item.result}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hackathons;

