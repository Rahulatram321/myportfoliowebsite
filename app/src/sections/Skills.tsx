import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  Atom,
  Binary,
  BookOpen,
  Bot,
  BrainCircuit,
  Braces,
  Code2,
  Container,
  Cpu,
  Database,
  Eye,
  GitBranch,
  Globe,
  Layers,
  Leaf,
  Monitor,
  Network,
  Server,
  TerminalSquare,
  Wind,
  Workflow,
  Zap,
} from 'lucide-react';
import { skillsConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

const categoryIconMap: Record<string, LucideIcon> = {
  Languages: Braces,
  Backend: Server,
  'AI & ML': BrainCircuit,
  Frontend: Monitor,
  'Data & Infra': Database,
  'Core CS': Cpu,
};

const skillIconMap: Record<string, LucideIcon> = {
  Java: Code2,
  Python: Code2,
  Go: GitBranch,
  TypeScript: Braces,
  SQL: Database,
  'Spring Boot': Leaf,
  FastAPI: Zap,
  'Node.js': Network,
  'REST APIs': Globe,
  Microservices: Layers,
  TensorFlow: BrainCircuit,
  OpenCV: Eye,
  RAG: BookOpen,
  LangGraph: GitBranch,
  'Multi-Agent Systems': Bot,
  React: Atom,
  'Next.js': Monitor,
  'Tailwind CSS': Wind,
  PostgreSQL: Database,
  MongoDB: Database,
  Docker: Container,
  'CI/CD': Workflow,
  Linux: TerminalSquare,
  Observability: Activity,
  DSA: Binary,
  'Operating Systems': Cpu,
  'Computer Networks': Network,
  DBMS: Database,
};

const getCategoryIcon = (name: string): LucideIcon => categoryIconMap[name] || Layers;
const getSkillIcon = (name: string): LucideIcon => skillIconMap[name] || Code2;

const Skills = () => {
  const hasSkills = skillsConfig.categories.length > 0;

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!hasSkills) {
      return;
    }

    const ctx = gsap.context(() => {
      const groups = gsap.utils.toArray<HTMLElement>('.skill-group');

      groups.forEach((group, index) => {
        gsap.fromTo(
          group,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: 'power2.out',
            delay: index * 0.05,
            scrollTrigger: {
              trigger: group,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [hasSkills]);

  if (!hasSkills) {
    return null;
  }

  return (
    <section id="skills" ref={sectionRef} className="section-shell" aria-labelledby="skills-title">
      <div className="section-container">
        <p className="section-eyebrow">{skillsConfig.sectionLabel}</p>
        <h2 id="skills-title" className="section-title">
          {skillsConfig.sectionTitle}
        </h2>
        <p className="section-subtitle">
          Production-oriented stack across backend engineering, AI systems, infrastructure, and core computer science.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {skillsConfig.categories.map((category) => (
            <article key={category.name} className="skill-group glass-card p-6" aria-label={`${category.name} skills`}>
              <div className="mb-1 flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[color:color-mix(in_srgb,var(--accent)_10%,transparent)] text-[var(--accent)]">
                  {(() => {
                    const CategoryIcon = getCategoryIcon(category.name);
                    return <CategoryIcon className="h-4 w-4" aria-hidden="true" />;
                  })()}
                </span>
                <h3 className="font-mono-custom text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">{category.name}</h3>
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5">
                {category.skills.map((skill) => (
                  <span
                    key={`${category.name}-${skill}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[color:color-mix(in_srgb,var(--surface)_92%,transparent)] px-3 py-1.5 text-xs text-[var(--text-secondary)]"
                  >
                    {(() => {
                      const SkillIcon = getSkillIcon(skill);
                      return <SkillIcon className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />;
                    })()}
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
