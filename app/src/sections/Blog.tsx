import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { writingConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

const Blog = () => {
  const hasPosts = writingConfig.posts.length > 0;

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!hasPosts) {
      return;
    }

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.writing-card');

      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.52,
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
  }, [hasPosts]);

  if (!hasPosts) {
    return null;
  }

  return (
    <section id="writing" ref={sectionRef} className="section-shell" aria-labelledby="writing-title">
      <div className="section-container">
        <p className="section-eyebrow">{writingConfig.sectionLabel}</p>
        <h2 id="writing-title" className="section-title">
          {writingConfig.sectionTitle}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {writingConfig.posts.map((post) => (
            <article
              key={post.id}
              className={`writing-card flex h-full flex-col p-6 ${post.featured ? 'glass-card-strong border-[var(--accent)]' : 'glass-card'}`}
              aria-label={post.title}
            >
              {post.featured ? (
                <span className="mb-3 inline-flex w-fit rounded-full border border-[var(--accent)] px-2 py-1 text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
                  Highlighted
                </span>
              ) : null}
              <p className="font-display text-2xl leading-tight">{post.title}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {post.date} · {post.readTime}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">{post.description}</p>

              <a
                href={post.href}
                className="mt-6 inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--accent)]"
                aria-label={`Read more about ${post.title}`}
              >
                Read more
                <ArrowRight className="h-4 w-4" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;

