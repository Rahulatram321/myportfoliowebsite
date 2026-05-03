import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';
import { testimonialsConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

const Testimonials = () => {
  const hasTestimonials = testimonialsConfig.testimonials.length > 0;

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!hasTestimonials) {
      return;
    }

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.testimonial-card');

      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: 'power2.out',
            delay: index * 0.06,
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
  }, [hasTestimonials]);

  if (!hasTestimonials) {
    return null;
  }

  return (
    <section id="testimonials" ref={sectionRef} className="section-shell" aria-labelledby="testimonials-title">
      <div className="section-container">
        <p className="section-eyebrow">{testimonialsConfig.sectionLabel}</p>
        <h2 id="testimonials-title" className="section-title">
          {testimonialsConfig.sectionTitle}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {testimonialsConfig.testimonials.map((item) => (
            <article key={item.id} className="testimonial-card glass-card h-full p-6" aria-label={`Testimonial by ${item.name}`}>
              <Quote className="h-5 w-5 text-[var(--accent)]" />
              <blockquote className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] md:text-base">“{item.quote}”</blockquote>
              <footer className="mt-5 border-t border-[var(--border)] pt-4">
                <p className="font-display text-lg">{item.name}</p>
                <p className="text-sm text-[var(--text-muted)]">
                  {item.title} · {item.company}
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

