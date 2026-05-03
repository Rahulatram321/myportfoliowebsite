import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Medal } from 'lucide-react';
import { achievementsConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

const Achievements = () => {
  const hasAchievements = achievementsConfig.achievements.length > 0;

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!hasAchievements) {
      return;
    }

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.achievement-card');

      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: 'power2.out',
            delay: index * 0.04,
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
  }, [hasAchievements]);

  if (!hasAchievements) {
    return null;
  }

  return (
    <section id="achievements" ref={sectionRef} className="section-shell" aria-labelledby="achievements-title">
      <div className="section-container">
        <p className="section-eyebrow">{achievementsConfig.sectionLabel}</p>
        <h2 id="achievements-title" className="section-title">
          {achievementsConfig.sectionTitle}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {achievementsConfig.achievements.map((achievement) => (
            <article key={achievement.id} className="achievement-card glass-card p-6" aria-label={achievement.title}>
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[color:color-mix(in_srgb,var(--accent)_18%,transparent)]">
                {achievement.type === 'hackathon' ? (
                  <Award className="h-5 w-5 text-[var(--accent)]" />
                ) : (
                  <Medal className="h-5 w-5 text-[var(--accent)]" />
                )}
              </div>

              <h3 className="font-display text-xl leading-tight">{achievement.title}</h3>
              {achievement.description ? <p className="mt-2 text-sm text-[var(--text-secondary)]">{achievement.description}</p> : null}

              <div className="mt-4">
                <span className="tag-chip">{achievement.type === 'hackathon' ? 'Hackathon' : 'Certification'}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;

