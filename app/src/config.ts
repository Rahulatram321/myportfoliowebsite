// =============================================================================
// Portfolio Configuration - Rahul Atram
// Centralized content and typed config for all sections
// =============================================================================

// -- Site-wide settings -------------------------------------------------------
export interface SiteConfig {
  title: string;
  description: string;
  language: string;
}

export const siteConfig: SiteConfig = {
  title: 'Rahul Atram | Software Engineer',
  description:
    'Software engineer focused on backend systems, applied AI, and open-source engineering. Building reliable products with clean architecture and measurable impact.',
  language: 'en',
};

// -- Hero Section -------------------------------------------------------------
export interface HeroNavItem {
  label: string;
  sectionId: string;
}

export interface HeroConfig {
  brandName: string;
  introLabel: string;
  decodeText: string;
  decodeChars: string;
  subtitle: string;
  tagline: string;
  ctaPrimary: string;
  ctaPrimaryTarget: string;
  ctaSecondary: string;
  ctaSecondaryTarget: string;
  ctaResume: string;
  resumeUrl: string;
  availabilityLabel: string;
  availabilityValue: string;
  navItems: HeroNavItem[];
}

export const heroConfig: HeroConfig = {
  brandName: 'RA',
  introLabel: 'Software Engineer',
  decodeText: 'RAHUL ATRAM',
  decodeChars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',
  subtitle: 'Software Engineer · AI Production · Backend & Data Systems',
  tagline:
    'I build production-grade backend and AI systems that are reliable under real load, practical for teams, and designed for measurable impact.',
  ctaPrimary: 'View Projects',
  ctaPrimaryTarget: 'projects',
  ctaSecondary: 'Contact Me',
  ctaSecondaryTarget: 'contact',
  ctaResume: 'Download Resume',
  resumeUrl: '/resume.pdf',
  availabilityLabel: 'Current Focus',
  availabilityValue: 'AI Production Engineering · Big Data Systems · Open Source',
  navItems: [
    { label: 'About', sectionId: 'about' },
    { label: 'Experience', sectionId: 'experience' },
    { label: 'Projects', sectionId: 'projects' },
    { label: 'Hackathons', sectionId: 'hackathons' },
    { label: 'Achievements', sectionId: 'achievements' },
    { label: 'Writing', sectionId: 'writing' },
    { label: 'Contact', sectionId: 'contact' },
  ],
};

// -- About Section ------------------------------------------------------------
export interface AboutMetric {
  label: string;
  value: string;
}

export interface AboutConfig {
  sectionLabel: string;
  sectionTitle: string;
  paragraphs: string[];
  education: {
    school: string;
    location: string;
    cgpa: string;
    degree: string;
  };
  metrics: AboutMetric[];
}

export const aboutConfig: AboutConfig = {
  sectionLabel: 'About',
  sectionTitle: 'I Build Reliable AI and Backend Systems',
  paragraphs: [
    'I am a third-year Computer Science undergraduate at SGGS Institute of Engineering & Technology, Nanded, focused on backend architecture, AI production workflows, and data-intensive software engineering.',
    'My work spans Java and Golang services, production AI pipelines, and GitHub-native automation systems that solve practical engineering and open-source maintenance challenges.',
    'I value clean architecture, measurable performance, and execution quality. I also publish technical deep-dives to break down complex systems in an implementation-first way.',
  ],
  education: {
    school: 'SGGS Institute of Engineering & Technology',
    location: 'Nanded, Maharashtra, India',
    cgpa: '8.0/10',
    degree: 'B.Tech in Computer Science & Engineering',
  },
  metrics: [
    { label: 'Production Projects', value: '10+' },
    { label: 'Global Hackathon Participation', value: '10+' },
    { label: 'Production-Ready Software Platforms', value: 'Built & Shipped' },
    { label: 'Technical Blog & Deep-Dive Analyst', value: 'Active' },
  ],
};

// -- Experience Section -------------------------------------------------------
export interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  location: string;
  duration: string;
  description: string[];
}

export interface ExperienceConfig {
  sectionLabel: string;
  sectionTitle: string;
  experiences: ExperienceItem[];
}

export const experienceConfig: ExperienceConfig = {
  sectionLabel: 'Experience',
  sectionTitle: 'Professional Journey',
  experiences: [
    {
      id: 1,
      role: 'Upcoming Software Engineering Intern (Big Data)',
      company: 'ValayBharat',
      location: 'India',
      duration: 'Upcoming',
      description: [
        'Upcoming role focused on big-data oriented software engineering and data-intensive product workflows.',
        'Will work on scalable data processing, backend integration, and production reliability at scale.',
      ],
    },
    {
      id: 2,
      role: 'Software Engineer Intern',
      company: 'Vrittify AI',
      location: 'Remote',
      duration: 'April 2026 - Present',
      description: [
        'Built and fine-tuned ML models for real-world AI applications across GenAI and Agentic AI workflows.',
        'Developed data preprocessing and transformation pipelines, and model evaluation frameworks for production AI.',
      ],
    },
    {
      id: 3,
      role: 'Software Developer Intern',
      company: 'Resobrand',
      location: 'Remote',
      duration: 'March 2026 - April 2026',
      description: [
        'Engineered backend services in Golang and Spring Boot, improving API latency by 30% under concurrent load.',
        'Deployed cloud-based systems with structured logging, reducing failure rates and improving service reliability.',
      ],
    },
    {
      id: 4,
      role: 'Secretary & Team Lead, Training and Placement Cell',
      company: 'SGGS Institute of Engineering & Technology',
      location: 'Nanded, India',
      duration: '2025 - Present',
      description: [
        'Led placement operations and coordination across recruiters, students, and internal teams.',
        'In my leadership cycle, crossed 500+ student offers out of 640 students with 100+ companies participating.',
        'Contributed to outcomes including a highest package of 62 LPA in the placement season.',
      ],
    },
    {
      id: 5,
      role: 'Open Source Contributor',
      company: 'CNCF OpenTelemetry',
      location: 'Remote',
      duration: 'November 2025 - Present',
      description: [
        'Resolved distributed tracing issues to improve observability reliability.',
        'Contributed fixes across modules used in production telemetry pipelines.',
      ],
    },
    {
      id: 6,
      role: 'DevOps Intern',
      company: 'Vaidsys Technologies',
      location: 'Remote',
      duration: 'July 2025 - September 2025',
      description: [
        'Automated CI/CD pipelines and reduced manual deployment effort by 60%.',
        'Improved uptime with Linux-based monitoring and incident response workflows.',
      ],
    },
  ],
};

// -- Projects Section ---------------------------------------------------------
export interface Project {
  id: number;
  title: string;
  description: string;
  stack: string[];
  completionDate: string;
  completionDetails: string;
  liveUrl?: string;
  githubUrl: string;
  featured: boolean;
}

export interface ProjectsConfig {
  sectionLabel: string;
  sectionTitle: string;
  projects: Project[];
}

export const projectsConfig: ProjectsConfig = {
  sectionLabel: 'Projects',
  sectionTitle: 'GitHub Projects',
  projects: [
    {
      id: 0,
      title: 'OSSentinel AI Platform (Upcoming Production Project)',
      description:
        'A complete GitHub-native autonomous AI co-maintainer platform for open-source repositories: real-time triage, intelligent PR analysis, and natural-language repository analytics.',
      stack: ['FastAPI', 'Google Gemini API', 'GitHub App', 'Webhooks', 'GitHub Actions', 'Tailwind CSS', 'Render'],
      completionDate: '2026-12-31',
      completionDetails:
        'Upcoming production-grade release. Architecture includes OSSentinel Core, PRism AI, and GitPulse modules with GitHub-native automation and zero-cost deployability.',
      githubUrl: 'https://github.com/Rahulatram321',
      featured: true,
    },
    {
      id: 1,
      title: 'Core API Guardrails',
      description:
        'Backend guardrail patterns for secure, reliable APIs with policy checks and defensive service controls.',
      stack: ['Java', 'Backend', 'API Security', 'Service Reliability'],
      completionDate: '2026-04-22',
      completionDetails: 'Core implementation completed and latest production-safe update pushed on April 22, 2026.',
      githubUrl: 'https://github.com/Rahulatram321/Core-API-Guardrails',
      featured: true,
    },
    {
      id: 2,
      title: 'Artistic Medium Classification from Metadata',
      description:
        'Project built as part of Ex Machina Hackathon at IIIT Allahabad: notebook-based ML workflow for classifying artistic mediums from structured metadata features.',
      stack: ['Hackathon: Ex Machina', 'IIIT Allahabad', 'Python', 'Machine Learning', 'Data Science'],
      completionDate: '2026-04-19',
      completionDetails:
        'Built as part of Ex Machina at IIIT Allahabad; modeling workflow finalized and latest update pushed on April 19, 2026.',
      githubUrl: 'https://github.com/Rahulatram321/Artistic-Medium-Classification-from-Metadata',
      featured: false,
    },
    {
      id: 3,
      title: 'SecureOps Env',
      description:
        'Hackathon project from Meta-Scalar School (sponsored by PyTorch and Hugging Face) focused on AI DevSecOps debugging and security audit experiments; reached semifinalist stage.',
      stack: ['Hackathon: Meta-Scalar School', 'PyTorch', 'Hugging Face', 'Python', 'DevSecOps'],
      completionDate: '2026-04-11',
      completionDetails:
        'Developed during Meta-Scalar School hackathon and reached semifinalist stage; core hardening milestone completed on April 11, 2026.',
      githubUrl: 'https://github.com/Rahulatram321/securecodops-env',
      featured: true,
    },
    {
      id: 4,
      title: 'EmoHealth AI App',
      description:
        'AI emotion detection system with real-time facial and voice inference, personalized feedback loops, and mental health assistance workflows.',
      stack: ['TensorFlow', 'OpenCV', 'React', 'Generative AI', 'Multi-Agent'],
      completionDate: '2026-04-09',
      completionDetails: 'Application feature cycle completed with latest update pushed on April 9, 2026.',
      liveUrl: 'https://emohealth.netlify.app',
      githubUrl: 'https://github.com/Rahulatram321/EmoHealth-ai-app',
      featured: true,
    },
    {
      id: 5,
      title: 'Gmail AI Agent',
      description:
        'AI agent workflow focused on Gmail-centric automation and assistant-style task execution.',
      stack: ['Agentic AI', 'Automation', 'Productivity'],
      completionDate: '2026-04-07',
      completionDetails: 'Initial automation flow completed and latest implementation pushed on April 7, 2026.',
      githubUrl: 'https://github.com/Rahulatram321/gmail-ai-agent',
      featured: false,
    },
    {
      id: 6,
      title: 'ATIS Strike Desert',
      description:
        'Applied AI/computer vision experiments for desert-strike style terrain use cases.',
      stack: ['Python', 'Computer Vision', 'AI'],
      completionDate: '2026-04-04',
      completionDetails: 'Computer-vision experiment baseline completed and updated on April 4, 2026.',
      githubUrl: 'https://github.com/Rahulatram321/atis-strike-desert',
      featured: true,
    },
    {
      id: 7,
      title: 'StockIQ - NSE Market Intelligence Dashboard',
      description:
        'Individual FinCal Hackathon project for NSE market intelligence with sector analytics, top movers, comparative insights, and forecasting workflows.',
      stack: ['FinCal Hackathon', 'Python', 'FastAPI', 'SQLite', 'Forecasting', 'Data Visualization'],
      completionDate: '2026-04-01',
      completionDetails:
        'Built as an individual FinCal Hackathon submission; latest dashboard + analytics update pushed on April 1, 2026.',
      githubUrl: 'https://github.com/Rahulatram321/stock-dashboard',
      featured: false,
    },
    {
      id: 8,
      title: 'ArogyaDoot',
      description:
        'TypeScript health-focused product prototype aligned with AI-assisted medical workflows.',
      stack: ['TypeScript', 'Healthcare', 'AI Product'],
      completionDate: '2026-03-21',
      completionDetails: 'Health prototype milestone completed with update pushed on March 21, 2026.',
      githubUrl: 'https://github.com/Rahulatram321/ArogyaDoot',
      featured: true,
    },
    {
      id: 9,
      title: 'MedOrion',
      description:
        'Real-time hospital operational intelligence system with stress modeling, anomaly detection, forecasting, and decision simulation.',
      stack: ['JavaScript', 'Analytics', 'Forecasting', 'Simulation'],
      completionDate: '2026-02-28',
      completionDetails: 'Operational intelligence modules completed and latest update pushed on February 28, 2026.',
      githubUrl: 'https://github.com/Rahulatram321/MedOrion',
      featured: true,
    },
    {
      id: 10,
      title: 'FinFlow',
      description:
        'Multi-tenant financial governance platform with RBAC, pessimistic locking, audit logs, and compliance-safe budget validation.',
      stack: ['Java', 'Spring Boot', 'PostgreSQL', 'JWT', 'RBAC'],
      completionDate: '2026-02-21',
      completionDetails: 'Governance and policy enforcement flow completed with update pushed on February 21, 2026.',
      githubUrl: 'https://github.com/Rahulatram321/finflow-governance-platform',
      featured: true,
    },
    {
      id: 11,
      title: 'FocusFlow',
      description:
        'Productivity and focus-oriented software project with workflow-centric UX patterns.',
      stack: ['Productivity', 'Workflow', 'App Development'],
      completionDate: '2026-02-16',
      completionDetails: 'Core workflow experience completed and latest update pushed on February 16, 2026.',
      githubUrl: 'https://github.com/Rahulatram321/focusflow',
      featured: false,
    },
    {
      id: 12,
      title: 'Auction Bidding System Using Java',
      description:
        'Real-time auction bidding platform enabling synchronized live bids over networked sessions.',
      stack: ['Java', 'Spring Boot', 'WebSocket', 'Realtime Systems'],
      completionDate: '2026-01-25',
      completionDetails: 'Realtime bidding workflow completed and latest update pushed on January 25, 2026.',
      githubUrl: 'https://github.com/Rahulatram321/Auction-BIDDING-System-Using-Java',
      featured: false,
    },
    {
      id: 13,
      title: 'EmoHealth AI MVP',
      description:
        'MVP implementation of EmoHealth focused on rapid iteration and user feedback cycles.',
      stack: ['TypeScript', 'React', 'MVP', 'AI Product'],
      completionDate: '2025-12-16',
      completionDetails: 'MVP scope completed and latest update pushed on December 16, 2025.',
      githubUrl: 'https://github.com/Rahulatram321/emohealth-ai-mvp',
      featured: false,
    },
    {
      id: 14,
      title: 'EmoHealth EBE Engine',
      description:
        'Emotional Biomarker Engine for early health prediction using face, voice, and behavior signals.',
      stack: ['JavaScript', 'AI', 'Signal Processing', 'HealthTech'],
      completionDate: '2025-12-13',
      completionDetails: 'Biomarker engine milestone completed and latest update pushed on December 13, 2025.',
      githubUrl: 'https://github.com/Rahulatram321/EmoHealth-EBE-Engine',
      featured: true,
    },
    {
      id: 15,
      title: 'Sustainable Marketplace',
      description:
        'Marketplace prototype focused on sustainability-oriented products and purchase flows.',
      stack: ['TypeScript', 'Marketplace', 'Web App'],
      completionDate: '2025-07-06',
      completionDetails: 'Marketplace prototype cycle completed and latest update pushed on July 6, 2025.',
      githubUrl: 'https://github.com/Rahulatram321/sustainable-marketplace',
      featured: false,
    },
    {
      id: 16,
      title: 'AI Therapist',
      description:
        'Emotion detector with webcam + Hindi voice feedback, recommendations, and interactive support flow.',
      stack: ['AI', 'Computer Vision', 'Voice UX'],
      completionDate: '2025-07-03',
      completionDetails: 'Emotion-interaction demo completed and latest update pushed on July 3, 2025.',
      githubUrl: 'https://github.com/Rahulatram321/AI-Therapist',
      featured: false,
    },
    {
      id: 17,
      title: 'Online Calendar Using Python Tkinter',
      description:
        'Desktop utility app implementing a Python Tkinter-based calendar interface.',
      stack: ['Python', 'Tkinter', 'Desktop App'],
      completionDate: '2025-02-20',
      completionDetails: 'Desktop utility implementation completed and latest update pushed on February 20, 2025.',
      githubUrl: 'https://github.com/Rahulatram321/Online-Calendar-Using-Python-Tkinter.',
      featured: false,
    },
    {
      id: 18,
      title: 'Real Estate Price Predictor',
      description:
        'End-to-end ML pipeline to forecast property prices from market behavior and structured housing features.',
      stack: ['Jupyter Notebook', 'Python', 'Scikit-learn', 'Pandas'],
      completionDate: '2025-02-01',
      completionDetails: 'End-to-end model pipeline completed and latest update pushed on February 1, 2025.',
      githubUrl: 'https://github.com/Rahulatram321/Real-Estate-Price-Predictor',
      featured: false,
    },
  ],
};

// -- Skills Section -----------------------------------------------------------
export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface SkillsConfig {
  sectionLabel: string;
  sectionTitle: string;
  categories: SkillCategory[];
}

export const skillsConfig: SkillsConfig = {
  sectionLabel: 'Skills',
  sectionTitle: 'Tech Stack',
  categories: [
    {
      name: 'Languages',
      skills: ['Java', 'Python', 'Go', 'TypeScript', 'SQL'],
    },
    {
      name: 'Backend',
      skills: ['Spring Boot', 'FastAPI', 'Node.js', 'REST APIs', 'Microservices'],
    },
    {
      name: 'AI & ML',
      skills: ['TensorFlow', 'OpenCV', 'RAG', 'LangGraph', 'Multi-Agent Systems'],
    },
    {
      name: 'Frontend',
      skills: ['React', 'Next.js', 'Tailwind CSS'],
    },
    {
      name: 'Data & Infra',
      skills: ['PostgreSQL', 'MongoDB', 'Docker', 'CI/CD', 'Linux', 'Observability'],
    },
    {
      name: 'Core CS',
      skills: ['DSA', 'Operating Systems', 'Computer Networks', 'DBMS'],
    },
  ],
};

// -- Achievements Section -----------------------------------------------------
export interface Achievement {
  id: number;
  type: 'hackathon' | 'certification';
  title: string;
  description?: string;
}

export interface AchievementsConfig {
  sectionLabel: string;
  sectionTitle: string;
  achievements: Achievement[];
}

export const achievementsConfig: AchievementsConfig = {
  sectionLabel: 'Achievements',
  sectionTitle: 'Recognition',
  achievements: [
    {
      id: 1,
      type: 'hackathon',
      title: 'Rank 1 - Codify (HackerRank Coding Challenge)',
      description: 'Secured first rank in the Codify competitive coding challenge.',
    },
    {
      id: 2,
      type: 'hackathon',
      title: 'Participant - CodeKshetra (GeeksforGeeks)',
      description: 'Participated in CodeKshetra coding challenge organized by GeeksforGeeks.',
    },
    {
      id: 3,
      type: 'certification',
      title: 'SQL (Basic) - HackerRank',
      description: 'Successfully cleared SQL Basic skill assessment.',
    },
    {
      id: 4,
      type: 'certification',
      title: 'SQL (Intermediate) - HackerRank',
      description: 'Successfully cleared SQL Intermediate skill assessment.',
    },
    {
      id: 5,
      type: 'hackathon',
      title: 'Semifinalist - Meta-Scalar School Hackathon',
      description: 'Sponsored by PyTorch and Hugging Face.',
    },
    {
      id: 6,
      type: 'hackathon',
      title: 'Finalist - TetherX 36-hour Hackathon',
      description: 'CodeChef x VIT Chennai',
    },
  ],
};

// -- Hackathons & Competitions Section ---------------------------------------
export interface HackathonItem {
  id: number;
  eventName: string;
  host: string;
  date: string;
  location: string;
  projectName: string;
  summary: string;
  techStack: string[];
  result: string;
}

export interface HackathonsConfig {
  sectionLabel: string;
  sectionTitle: string;
  intro: string;
  items: HackathonItem[];
}

export const hackathonsConfig: HackathonsConfig = {
  sectionLabel: 'Hackathons',
  sectionTitle: 'Competitions & Build Sprints',
  intro:
    'I enjoy high-pressure build environments where rapid iteration, collaboration, and product thinking matter as much as raw implementation speed.',
  items: [
    {
      id: 1,
      eventName: 'GitHub DevDays Hackathon',
      host: 'GGITS Jabalpur',
      date: '2026',
      location: 'Jabalpur, India',
      projectName: 'OSSentinel AI Platform',
      summary:
        'Ongoing hackathon project: building a GitHub-native autonomous AI co-maintainer platform with issue triage, PR review intelligence, and repo analytics.',
      techStack: ['FastAPI', 'Gemini API', 'GitHub App', 'Webhooks', 'GitHub Actions', 'Tailwind CSS'],
      result: 'Ongoing',
    },
    {
      id: 2,
      eventName: 'TetherX 36-hour Hackathon',
      host: 'CodeChef x VIT Chennai',
      date: '2025',
      location: 'Chennai, India',
      projectName: 'AI Systems Prototype',
      summary:
        'Designed and shipped an AI-enabled prototype under 36-hour constraints with strong emphasis on reliability and demo readiness.',
      techStack: ['Python', 'FastAPI', 'React', 'LLM APIs'],
      result: 'Finalist',
    },
    {
      id: 3,
      eventName: 'YOLO 24 Hackathon',
      host: 'MIT WPU Pune',
      date: '2025',
      location: 'Pune, India',
      projectName: 'AI Product Sprint',
      summary:
        'Participated in rapid prototype challenge focused on practical AI solutioning and execution under time constraints.',
      techStack: ['AI', 'Rapid Prototyping', 'Team Build'],
      result: 'Finalist',
    },
    {
      id: 4,
      eventName: 'Meta-Scalar School Hackathon',
      host: 'Meta-Scalar School (Sponsored by PyTorch & Hugging Face)',
      date: '2026',
      location: 'India',
      projectName: 'SecureOps Env',
      summary:
        'Developed an AI DevSecOps environment focused on secure model workflows, pipeline validation, and reliability checks.',
      techStack: ['Python', 'PyTorch', 'Hugging Face', 'DevSecOps'],
      result: 'Semifinalist',
    },
    {
      id: 5,
      eventName: 'Ideathon 3.0',
      host: 'National Hackathon Circuit',
      date: '2025',
      location: 'India',
      projectName: 'Problem-to-Prototype Sprint',
      summary:
        'Built and presented a complete product concept with technical architecture and execution roadmap in a 24-hour challenge.',
      techStack: ['System Design', 'Rapid Prototyping', 'Pitching'],
      result: '4th Place',
    },
    {
      id: 6,
      eventName: 'Gen-AI Sprint Hackathon',
      host: 'Gen-AI Sprint Organizing Track',
      date: '2026',
      location: 'India',
      projectName: 'AI Systems Sprint Prototype',
      summary:
        'Participated in a high-velocity GenAI sprint focused on rapid prototyping, model orchestration, and practical AI product execution.',
      techStack: ['GenAI', 'Python', 'Rapid Prototyping', 'AI Workflows'],
      result: 'Participant',
    },
    {
      id: 7,
      eventName: 'Ex Machina Hackathon',
      host: 'IIIT Allahabad',
      date: '2026',
      location: 'Allahabad, India',
      projectName: 'Artistic Medium Classification from Metadata',
      summary:
        'Built an ML classification pipeline using metadata features for artistic medium prediction during the Ex Machina sprint.',
      techStack: ['Python', 'Machine Learning', 'Jupyter Notebook', 'Data Modeling'],
      result: 'Participant',
    },
    {
      id: 8,
      eventName: 'Vibe-a-Thon',
      host: 'Nitte Meenakshi Institute of Technology (NMIT), Yelahanka',
      date: '2026',
      location: 'Bengaluru, India',
      projectName: 'AI Resume Analyzer',
      summary:
        'Built an AI-powered resume analyzer that scores resumes, extracts role-fit signals, and generates actionable improvement suggestions.',
      techStack: ['NLP', 'Python', 'Model Scoring', 'Prompt Engineering'],
      result: 'Participant',
    },
    {
      id: 9,
      eventName: 'FinCal Hackathon',
      host: 'FinCal Challenge Track',
      date: '2026',
      location: 'India',
      projectName: 'StockIQ - NSE Market Intelligence Dashboard',
      summary:
        'Built as an individual participant: an NSE analytics dashboard with sector heatmap, movers, and forecasting capabilities.',
      techStack: ['Python', 'FastAPI', 'SQLite', 'Time-Series Analytics'],
      result: 'Individual Participant',
    },
    {
      id: 10,
      eventName: 'South Bitwars 3.0',
      host: 'VIT',
      date: '2025',
      location: 'India',
      projectName: 'Competitive Coding Track',
      summary:
        'Participated in a high-intensity coding and problem-solving event focused on algorithmic performance.',
      techStack: ['DSA', 'Competitive Coding'],
      result: 'Participant',
    },
  ],
};

// -- Open Source Contributions Section ---------------------------------------
export type ContributionTag = 'bug fix' | 'feature' | 'docs' | 'performance' | 'refactor';

export interface OpenSourceContribution {
  id: number;
  repoName: string;
  organization: string;
  title: string;
  summary: string;
  tags: ContributionTag[];
  link: string;
}

export interface OpenSourceConfig {
  sectionLabel: string;
  sectionTitle: string;
  githubProfile: string;
  contributions: OpenSourceContribution[];
}

export const openSourceConfig: OpenSourceConfig = {
  sectionLabel: 'Open Source',
  sectionTitle: 'Contribution Showcase',
  githubProfile: 'https://github.com/Rahulatram321',
  contributions: [
    {
      id: 1,
      repoName: 'besu-eth/besu',
      organization: 'Hyperledger Besu',
      title: 'Plugin API enhancement with versioning + watchdog logic',
      summary:
        'Opened PR #10252: \"feat: enhance Plugin API with versioning and implement novel Watchdog...\"',
      tags: ['feature'],
      link: 'https://github.com/besu-eth/besu/pull/10252',
    },
    {
      id: 2,
      repoName: 'sonic-net/sonic-sairedis',
      organization: 'SONiC',
      title: 'Build system optimization contribution',
      summary:
        'Opened PR #1837: \"debian: Avoid double libsairedis build for syncd-rpc\".',
      tags: ['bug fix', 'performance'],
      link: 'https://github.com/sonic-net/sonic-sairedis/pull/1837',
    },
    {
      id: 3,
      repoName: 'sonic-net/sonic-sairedis',
      organization: 'SONiC',
      title: 'FlexCounter bulk operation fix',
      summary:
        'Opened PR #1822: \"syncd: skip invalid VIDs in FlexCounter bulk operation\".',
      tags: ['bug fix', 'performance'],
      link: 'https://github.com/sonic-net/sonic-sairedis/pull/1822',
    },
    {
      id: 4,
      repoName: 'open-telemetry/opentelemetry-collector',
      organization: 'CNCF OpenTelemetry',
      title: 'Collector contribution workspace and fixes',
      summary:
        'Maintained an active contribution fork for OpenTelemetry Collector related work and fixes.',
      tags: ['refactor', 'bug fix'],
      link: 'https://github.com/Rahulatram321/opentelemetry-collector',
    },
    {
      id: 5,
      repoName: 'Medisense (fork)',
      organization: 'Medisense Project',
      title: 'Fork-based collaboration and improvements',
      summary:
        'Contributed through a maintained fork used for AI-health feature and implementation updates.',
      tags: ['feature', 'refactor'],
      link: 'https://github.com/Rahulatram321/Medisense',
    },
    {
      id: 6,
      repoName: 'tnp-website-new-version (fork)',
      organization: 'SGGS TnP Cell',
      title: 'Institution website contribution fork',
      summary:
        'Contributed via fork to the training and placement cell website project.',
      tags: ['feature', 'docs'],
      link: 'https://github.com/Rahulatram321/tnp-website-new-version',
    },
  ],
};

// -- Testimonials Section -----------------------------------------------------
export interface TestimonialItem {
  id: number;
  quote: string;
  name: string;
  title: string;
  company: string;
}

export interface TestimonialsConfig {
  sectionLabel: string;
  sectionTitle: string;
  testimonials: TestimonialItem[];
}

export const testimonialsConfig: TestimonialsConfig = {
  sectionLabel: 'Testimonials',
  sectionTitle: 'Recommendations',
  testimonials: [
    {
      id: 1,
      quote:
        'Rahul consistently brought strong ownership to backend tasks and improved service quality with practical engineering decisions.',
      name: 'A. Sharma',
      title: 'Engineering Mentor',
      company: 'Resobrand',
    },
    {
      id: 2,
      quote:
        'He combines problem-solving speed with clean implementation. His collaboration style makes team execution smoother.',
      name: 'P. Iyer',
      title: 'Hackathon Teammate',
      company: 'Block-Coders',
    },
    {
      id: 3,
      quote:
        'Rahul contributed thoughtfully to open-source issues and communicated technical tradeoffs clearly throughout review.',
      name: 'Open Source Maintainer',
      title: 'Project Reviewer',
      company: 'Community',
    },
  ],
};

// -- Writing Section ----------------------------------------------------------
export interface WritingPost {
  id: number;
  title: string;
  date: string;
  description: string;
  readTime: string;
  href: string;
  featured: boolean;
}

export interface WritingConfig {
  sectionLabel: string;
  sectionTitle: string;
  posts: WritingPost[];
}

export const writingConfig: WritingConfig = {
  sectionLabel: 'Published Writing',
  sectionTitle: 'Featured Engineering Blogs',
  posts: [
    {
      id: 1,
      title: 'Engineering the Guardian: Atomic API Guardrails and Real-Time Systems',
      date: '2026',
      description:
        'Deep dive into atomic API guardrails, reliability design, and real-time backend safety patterns.',
      readTime: 'Dev.to post',
      href: 'https://dev.to/rahul_atram_986a35c080e21/engineering-the-guardian-a-deep-dive-into-atomic-api-guardrails-and-real-time-systems-4a4m',
      featured: true,
    },
    {
      id: 2,
      title: 'Unmasking the Masterpiece: Semantic AI for Art History Intelligence',
      date: '2026',
      description:
        'How semantic AI was used to decode large-scale art-history context and metadata patterns.',
      readTime: 'Dev.to post',
      href: 'https://dev.to/rahul_atram_986a35c080e21/unmasking-the-masterpiece-how-i-leveraged-semantic-ai-to-decode-5000-years-of-art-history-3k3d',
      featured: true,
    },
    {
      id: 3,
      title: 'Next Blog: OSSentinel AI Platform Build Notes',
      date: 'Upcoming',
      description:
        'Planned write-up covering architecture decisions, GitHub-native automation, and production tradeoffs in OSSentinel.',
      readTime: 'Upcoming',
      href: '#',
      featured: false,
    },
  ],
};

// -- Contact Section ----------------------------------------------------------
export interface SocialLink {
  icon: 'github' | 'linkedin' | 'instagram' | 'leetcode' | 'hackerrank';
  label: string;
  href: string;
}

export interface ContactConfig {
  sectionLabel: string;
  sectionTitle: string;
  subtitle: string;
  email: string;
  phone: string;
  socialLinks: SocialLink[];
}

export const contactConfig: ContactConfig = {
  sectionLabel: 'Contact',
  sectionTitle: 'Let\'s Build Something Useful',
  subtitle:
    'If you are hiring, collaborating, or building an engineering-first product, I would love to connect.',
  email: 'rahulatram0226@gmail.com',
  phone: '+91-7028001126',
  socialLinks: [
    {
      icon: 'github',
      label: 'GitHub',
      href: 'https://github.com/Rahulatram321',
    },
    {
      icon: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/rahul-atram-3aa7022a7',
    },
    {
      icon: 'instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/rahulatram___/',
    },
    {
      icon: 'leetcode',
      label: 'LeetCode',
      href: 'https://leetcode.com/',
    },
  ],
};

// -- Footer Section -----------------------------------------------------------
export interface FooterLink {
  label: string;
  sectionId: string;
}

export interface FooterConfig {
  brandName: string;
  brandDescription: string;
  copyrightText: string;
  quickLinksTitle: string;
  quickLinks: FooterLink[];
  bottomLinks: string[];
}

export const footerConfig: FooterConfig = {
  brandName: 'Rahul Atram',
  brandDescription:
    'Software engineer building robust backend systems, practical AI products, and open-source contributions with measurable impact.',
  copyrightText: '© 2026 Rahul Atram. All rights reserved.',
  quickLinksTitle: 'Quick Links',
  quickLinks: [
    { label: 'About', sectionId: 'about' },
    { label: 'Experience', sectionId: 'experience' },
    { label: 'Projects', sectionId: 'projects' },
    { label: 'Hackathons', sectionId: 'hackathons' },
    { label: 'Achievements', sectionId: 'achievements' },
    { label: 'Open Source', sectionId: 'open-source' },
    { label: 'Writing', sectionId: 'writing' },
    { label: 'Contact', sectionId: 'contact' },
  ],
  bottomLinks: ['Privacy', 'Terms'],
};

