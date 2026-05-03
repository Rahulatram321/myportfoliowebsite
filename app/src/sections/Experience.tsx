import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { experienceConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const hasExperience = experienceConfig.experiences.length > 0;

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!hasExperience) {
      return;
    }

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.experience-card');

      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power2.out',
            delay: index * 0.05,
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [hasExperience]);

  if (!hasExperience) {
    return null;
  }

  return (
    <section id="experience" ref={sectionRef} className="section-shell" aria-labelledby="experience-title">
      <div className="section-container">
        <p className="section-eyebrow">{experienceConfig.sectionLabel}</p>
        <h2 id="experience-title" className="section-title">
          {experienceConfig.sectionTitle}
        </h2>

        <div className="mt-10 space-y-5">
          {experienceConfig.experiences.map((experience) => (
            <article key={experience.id} className="experience-card glass-card p-6 md:p-7" aria-label={experience.role}>
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                <div>
                  <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[color:color-mix(in_srgb,var(--accent)_18%,transparent)]">
                    <Briefcase className="h-4 w-4 text-[var(--accent)]" />
                  </div>
                  <h3 className="font-display text-2xl leading-tight">{experience.role}</h3>
                  <p className="mt-1 text-base text-[var(--text-secondary)]">{experience.company}</p>
                </div>

                <div className="space-y-1 text-sm text-[var(--text-muted)]">
                  <p className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    {experience.location}
                  </p>
                  <p className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {experience.duration}
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)] md:text-base">
                {experience.description.map((line, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

