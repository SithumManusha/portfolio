export interface SkillItem {
  name: string;
  icon: string;
  color?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  skills: SkillItem[];
}

export const skillsCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'fa-solid fa-code',
    skills: [
      { name: 'Java', icon: 'fa-brands fa-java', color: '#ea580c' },
      { name: 'Python', icon: 'fa-brands fa-python', color: '#3776ab' },
      { name: 'JavaScript', icon: 'fa-brands fa-js', color: '#eab308' },
      { name: 'TypeScript', icon: 'fa-solid fa-file-code', color: '#3b82f6' },
      { name: 'PHP', icon: 'fa-brands fa-php', color: '#777bb4' },
      { name: 'C', icon: 'fa-solid fa-c', color: '#659ad2' },
      { name: 'SQL', icon: 'fa-solid fa-database', color: '#06b6d4' }
    ]
  },
  {
    id: 'frontend',
    title: 'Front-end Development',
    icon: 'fa-solid fa-globe',
    skills: [
      { name: 'React', icon: 'fa-brands fa-react', color: '#06b6d4' },
      { name: 'Next.js', icon: 'fa-solid fa-layer-group', color: '#ffffff' },
      { name: 'Tailwind CSS', icon: 'fa-solid fa-wind', color: '#38bdf8' },
      { name: 'Recharts', icon: 'fa-solid fa-chart-line', color: '#8884d8' },
      { name: 'IndexedDB', icon: 'fa-solid fa-hard-drive', color: 'var(--primary-color)' },
      { name: 'Turborepo', icon: 'fa-solid fa-cubes', color: '#ef4444' }
    ]
  },
  {
    id: 'backend',
    title: 'Back-end & Messaging',
    icon: 'fa-solid fa-server',
    skills: [
      { name: 'Spring Boot', icon: 'fa-solid fa-leaf', color: '#6db33f' },
      { name: 'FastAPI', icon: 'fa-solid fa-bolt', color: '#009688' },
      { name: 'Node.js & Express', icon: 'fa-brands fa-node-js', color: '#22c55e' },
      { name: 'NestJS', icon: 'fa-solid fa-fire', color: '#e0234e' },
      { name: 'PHP', icon: 'fa-brands fa-php', color: '#777bb4' },
      { name: 'RabbitMQ', icon: 'fa-solid fa-tower-broadcast', color: '#ff6600' },
      { name: 'WebSockets (Socket.io)', icon: 'fa-solid fa-plug', color: '#38bdf8' },
      { name: 'RESTful APIs', icon: 'fa-solid fa-network-wired', color: '#38bdf8' }
    ]
  },
  {
    id: 'databases',
    title: 'Databases & ORM',
    icon: 'fa-solid fa-database',
    skills: [
      { name: 'PostgreSQL (PostGIS, Supabase)', icon: 'fa-solid fa-database', color: '#336791' },
      { name: 'MySQL', icon: 'fa-solid fa-server', color: '#00758f' },
      { name: 'SQLite & PDO', icon: 'fa-solid fa-hard-drive', color: '#003B57' },
      { name: 'Spring Data JPA & Hibernate', icon: 'fa-solid fa-table', color: '#6db33f' },
      { name: 'Prisma ORM', icon: 'fa-solid fa-gem', color: '#818cf8' },
      { name: 'Drizzle ORM', icon: 'fa-solid fa-droplet', color: '#c5f74f' }
    ]
  },
  {
    id: 'testing',
    title: 'Testing & Security Analysis',
    icon: 'fa-solid fa-vial-circle-check',
    skills: [
      { name: 'JUnit', icon: 'fa-solid fa-vial', color: '#25a162' },
      { name: 'Pytest', icon: 'fa-solid fa-vial-virus', color: '#0a9edc' },
      { name: 'Vitest', icon: 'fa-solid fa-bolt', color: '#facc15' },
      { name: 'Playwright', icon: 'fa-solid fa-masks-theater', color: '#2e64b7' },
      { name: 'Postman', icon: 'fa-solid fa-paper-plane', color: '#f97316' },
      { name: 'CodeQL', icon: 'fa-solid fa-shield-halved', color: '#10b981' }
    ]
  },
  {
    id: 'tools',
    title: 'DevOps & Integrations',
    icon: 'fa-solid fa-toolbox',
    skills: [
      { name: 'Docker & Compose', icon: 'fa-brands fa-docker', color: '#2496ed' },
      { name: 'Git & GitHub', icon: 'fa-brands fa-git-alt', color: '#f05032' },
      { name: 'GitHub Actions (CI/CD)', icon: 'fa-solid fa-gears', color: '#2088ff' },
      { name: 'Google Gemini API', icon: 'fa-solid fa-sparkles', color: '#60a5fa' },
      { name: 'OpenAI API', icon: 'fa-solid fa-brain', color: '#34d399' },
      { name: 'Scikit-learn', icon: 'fa-solid fa-chart-simple', color: '#f59e0b' }
    ]
  }
];

// Skills Summary Metrics & Infinite Marquee Data
export const skillsMetrics = [
  {
    icon: 'fa-solid fa-code',
    num: '7',
    label: 'Languages',
    sub: 'Java, Python, JS/TS, PHP, C, SQL'
  },
  {
    icon: 'fa-solid fa-server',
    num: '5',
    label: 'Featured Systems',
    sub: 'Full-Stack, Microservices & Offline Sync'
  },
  {
    icon: 'fa-solid fa-vial-circle-check',
    num: '222+',
    label: 'Automated Tests',
    sub: '31 JUnit + 97 & 68 Vitest + 26 CI Tests'
  },
  {
    icon: 'fa-solid fa-shield-halved',
    num: 'CI/CD',
    label: 'Docker & CodeQL',
    sub: 'GitHub Actions, Type Safety & ACID SQL'
  }
];

export const marqueeSkillsRow1 = [
  { name: 'Java 21', tag: 'Backend Core', color: '#f89820' },
  { name: 'Spring Boot 3', tag: 'Microservices & REST', color: '#6db33f' },
  { name: 'Next.js', tag: 'Full-Stack React', color: '#38bdf8' },
  { name: 'TypeScript', tag: 'End-to-End Type Safety', color: '#3178c6' },
  { name: 'PostgreSQL & PostGIS', tag: 'Relational & Spatial DB', color: '#336791' },
  { name: 'RabbitMQ', tag: 'Outbox & Event Bus', color: '#ff6600' },
  { name: 'Docker & Compose', tag: 'Containerization', color: '#2496ed' },
  { name: 'React', tag: 'Component UI', color: '#61dafb' },
  { name: 'NestJS & Node.js', tag: 'Backend Services', color: '#22c55e' },
  { name: 'Prisma & Drizzle ORM', tag: 'Type-Safe SQL', color: '#c5f74f' },
];

export const marqueeSkillsRow2 = [
  { name: 'Python & FastAPI', tag: 'Microservices & NLP', color: '#3776ab' },
  { name: 'JUnit 5 & Pytest', tag: 'Backend Testing', color: '#25a162' },
  { name: 'Vitest & Playwright', tag: 'Frontend & E2E Tests', color: '#facc15' },
  { name: 'IndexedDB & Socket.io', tag: 'Offline Sync & Telemetry', color: '#6366f1' },
  { name: 'Google Gemini API', tag: 'LLM Integrations', color: '#60a5fa' },
  { name: 'OpenAI API & Scikit-learn', tag: 'Analytics & TF-IDF', color: '#34d399' },
  { name: 'GitHub Actions & CodeQL', tag: 'CI/CD & Security', color: '#f05032' },
  { name: 'Spring Data JPA', tag: 'Hibernate & ACID SQL', color: '#6db33f' },
  { name: 'Turborepo', tag: 'Monorepo Tooling', color: '#ef4444' },
  { name: 'PHP 8 (MVC & PDO)', tag: 'Web Publishing', color: '#777bb4' },
];

// Certifications Data Structure
