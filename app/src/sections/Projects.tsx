import { useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github, Star } from 'lucide-react';
import { projectsConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

type ProjectFilter = 'all' | 'featured';

const Projects = () => {
  const hasProjects = projectsConfig.projects.length > 0;

  const sectionRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');

  const sortedProjects = useMemo(() => {
    return [...projectsConfig.projects].sort((a, b) => {
      return new Date(b.completionDate).getTime() - new Date(a.completionDate).getTime();
    });
  }, []);

  const displayedProjects = useMemo(() => {
    if (activeFilter === 'featured') {
      return sortedProjects.filter((project) => project.featured);
    }
    return sortedProjects;
  }, [activeFilter, sortedProjects]);

  const featuredCount = useMemo(() => {
    return sortedProjects.filter((project) => project.featured).length;
  }, [sortedProjects]);

  const formatCompletionDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  useEffect(() => {
    if (!hasProjects) {
      return;
    }

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.project-card');
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power2.out',
            delay: index * 0.04,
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
  }, [activeFilter, displayedProjects.length, hasProjects]);

  if (!hasProjects) {
    return null;
  }

  return (
    <section id="projects" ref={sectionRef} className="section-shell" aria-labelledby="projects-title">
      <div className="section-container">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-eyebrow">{projectsConfig.sectionLabel}</p>
            <h2 id="projects-title" className="section-title">
              {projectsConfig.sectionTitle}
            </h2>
          </div>
          <div className="inline-flex w-fit items-center rounded-xl border border-[var(--border)] p-1">
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={`rounded-lg px-3 py-1.5 text-sm ${
                activeFilter === 'all'
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                  : 'text-[var(--text-secondary)]'
              }`}
              aria-pressed={activeFilter === 'all'}
            >
              Show All ({sortedProjects.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter('featured')}
              className={`rounded-lg px-3 py-1.5 text-sm ${
                activeFilter === 'featured'
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                  : 'text-[var(--text-secondary)]'
              }`}
              aria-pressed={activeFilter === 'featured'}
            >
              Featured ({featuredCount})
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {displayedProjects.map((project) => (
            <article key={project.id} className="project-card glass-card flex h-full flex-col p-6">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-display text-2xl leading-tight">{project.title}</h3>
                {project.featured ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-2 py-1 text-[11px] text-[var(--text-muted)]">
                    <Star className="h-3 w-3 text-[var(--accent)]" />
                    Featured
                  </span>
                ) : null}
              </div>

              <p className="line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)] md:text-base">{project.description}</p>
              <p className="mt-3 text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
                Completed: {formatCompletionDate(project.completionDate)}
              </p>
              <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[var(--text-muted)]">
                {project.completionDetails}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={`${project.id}-${tech}`} className="tag-chip">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-4 text-sm">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--accent)]"
                  aria-label={`Open source code for ${project.title}`}
                >
                  <Github className="h-4 w-4" />
                  Source
                </a>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--accent)]"
                    aria-label={`Open live demo for ${project.title}`}
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
