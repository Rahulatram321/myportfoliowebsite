import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github } from 'lucide-react';
import { openSourceConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

const OpenSource = () => {
  const hasContributions = openSourceConfig.contributions.length > 0;

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!hasContributions) {
      return;
    }

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.oss-card');

      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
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
  }, [hasContributions]);

  if (!hasContributions) {
    return null;
  }

  return (
    <section id="open-source" ref={sectionRef} className="section-shell" aria-labelledby="open-source-title">
      <div className="section-container">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-eyebrow">{openSourceConfig.sectionLabel}</p>
            <h2 id="open-source-title" className="section-title">
              {openSourceConfig.sectionTitle}
            </h2>
          </div>

          <a
            href={openSourceConfig.githubProfile}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex"
            aria-label="Open GitHub profile"
          >
            <Github className="mr-2 h-4 w-4" />
            GitHub Profile
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {openSourceConfig.contributions.map((entry) => (
            <article key={entry.id} className="oss-card glass-card flex h-full flex-col p-6" aria-label={entry.title}>
              <p className="font-display text-xl">{entry.title}</p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {entry.organization} · {entry.repoName}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{entry.summary}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {entry.tags.map((tag) => (
                  <span key={`${entry.id}-${tag}`} className="tag-chip">
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href={entry.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--accent)]"
                aria-label={`Open contribution link for ${entry.title}`}
              >
                Open Link
                <ExternalLink className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OpenSource;

