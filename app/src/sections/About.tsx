import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, MapPin, Award } from 'lucide-react';
import { aboutConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const hasAboutContent = aboutConfig.paragraphs.length > 0;

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!hasAboutContent) {
      return;
    }

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('[data-reveal]');

      items.forEach((item, index) => {
        gsap.fromTo(
          item,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power2.out',
            delay: index * 0.04,
            scrollTrigger: {
              trigger: item,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [hasAboutContent]);

  if (!hasAboutContent) {
    return null;
  }

  return (
    <section id="about" ref={sectionRef} className="section-shell" aria-labelledby="about-title">
      <div className="section-container">
        <p className="section-eyebrow" data-reveal>
          {aboutConfig.sectionLabel}
        </p>
        <h2 id="about-title" className="section-title" data-reveal>
          {aboutConfig.sectionTitle}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-5">
          <article className="glass-card p-6 md:p-8 lg:col-span-3" data-reveal>
            <div className="space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] md:text-base">
              {aboutConfig.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </article>

          <aside className="space-y-6 lg:col-span-2">
            <article className="glass-card p-6" data-reveal aria-label="Education details">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[color:color-mix(in_srgb,var(--accent)_18%,transparent)]">
                <GraduationCap className="h-5 w-5 text-[var(--accent)]" />
              </div>
              <h3 className="font-display text-xl">{aboutConfig.education.degree}</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">{aboutConfig.education.school}</p>
              <div className="mt-4 space-y-2 text-sm text-[var(--text-muted)]">
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {aboutConfig.education.location}
                </p>
                <p className="flex items-center gap-2">
                  <Award className="h-4 w-4" />
                  CGPA: {aboutConfig.education.cgpa}
                </p>
              </div>
            </article>

            <div className="grid grid-cols-2 gap-3" data-reveal>
              {aboutConfig.metrics.map((metric) => (
                <div key={metric.label} className="glass-card p-4">
                  <p className="font-display text-xl">{metric.value}</p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{metric.label}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>

      </div>
    </section>
  );
};

export default About;

