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
      { name: 'TypeScript', icon: 'fa-solid fa-file-code', color: '#3b82f6' },
      { name: 'JavaScript', icon: 'fa-brands fa-js', color: '#eab308' },
      { name: 'Python', icon: 'fa-brands fa-python', color: '#3776ab' },
      { name: 'PHP', icon: 'fa-brands fa-php', color: '#777bb4' },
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
      { name: 'HTML5', icon: 'fa-brands fa-html5', color: '#e34f26' },
      { name: 'CSS3', icon: 'fa-brands fa-css3-alt', color: '#1572b6' },
      { name: 'Tailwind CSS', icon: 'fa-solid fa-wind', color: '#38bdf8' },
      { name: 'IndexedDB', icon: 'fa-solid fa-hard-drive', color: 'var(--primary-color)' }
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
      { name: 'RESTful APIs', icon: 'fa-solid fa-network-wired', color: '#38bdf8' },
      { name: 'JWT', icon: 'fa-solid fa-key', color: '#f59e0b' },
      { name: 'Socket.io', icon: 'fa-solid fa-plug', color: '#38bdf8' },
      { name: 'RabbitMQ', icon: 'fa-solid fa-tower-broadcast', color: '#ff6600' }
    ]
  },
  {
    id: 'databases',
    title: 'Databases & ORM',
    icon: 'fa-solid fa-database',
    skills: [
      { name: 'PostgreSQL (PostGIS)', icon: 'fa-solid fa-database', color: '#336791' },
      { name: 'MySQL', icon: 'fa-solid fa-server', color: '#00758f' },
      { name: 'SQLite', icon: 'fa-solid fa-hard-drive', color: '#003B57' },
      { name: 'Prisma ORM', icon: 'fa-solid fa-gem', color: '#818cf8' }
    ]
  },
  {
    id: 'testing',
    title: 'Testing & API Tools',
    icon: 'fa-solid fa-vial-circle-check',
    skills: [
      { name: 'JUnit', icon: 'fa-solid fa-vial', color: '#25a162' },
      { name: 'Vitest', icon: 'fa-solid fa-bolt', color: '#facc15' },
      { name: 'Pytest', icon: 'fa-solid fa-vial-virus', color: '#0a9edc' },
      { name: 'Playwright', icon: 'fa-solid fa-masks-theater', color: '#2e64b7' },
      { name: 'Postman', icon: 'fa-solid fa-paper-plane', color: '#f97316' }
    ]
  },
  {
    id: 'tools',
    title: 'DevOps & Integrations',
    icon: 'fa-solid fa-toolbox',
    skills: [
      { name: 'Docker', icon: 'fa-brands fa-docker', color: '#2496ed' },
      { name: 'Git & GitHub', icon: 'fa-brands fa-git-alt', color: '#f05032' },
      { name: 'GitHub Actions (CI/CD)', icon: 'fa-solid fa-gears', color: '#2088ff' },
      { name: 'Jira', icon: 'fa-brands fa-jira', color: '#2684ff' },
      { name: 'Google Gemini API', icon: 'fa-solid fa-wand-magic-sparkles', color: '#60a5fa' }
    ]
  }
];

// Skills Summary Metrics & Infinite Marquee Data
export const skillsMetrics = [
  {
    icon: 'fa-solid fa-code',
    num: '6',
    label: 'Languages',
    sub: 'Java, TypeScript, JavaScript, Python, PHP, SQL'
  },
  {
    icon: 'fa-solid fa-server',
    num: '8',
    label: 'Featured Systems',
    sub: 'Full-Stack, Microservices, QA & Robotics'
  },
  {
    icon: 'fa-solid fa-vial-circle-check',
    num: '229+',
    label: 'Automated Tests',
    sub: '31 JUnit + 97 & 68 Vitest + 33 CI Tests'
  },
  {
    icon: 'fa-solid fa-shield-halved',
    num: 'CI/CD',
    label: 'Docker & GitHub Actions',
    sub: 'Automated builds and tests on every push'
  }
];

export const marqueeSkillsRow1 = [
  { name: 'Java 21', tag: 'Backend Core', color: '#f89820' },
  { name: 'Spring Boot', tag: 'REST APIs', color: '#6db33f' },
  { name: 'Next.js', tag: 'Full-Stack React', color: '#38bdf8' },
  { name: 'TypeScript', tag: 'Type Safety', color: '#3178c6' },
  { name: 'PostgreSQL & PostGIS', tag: 'Relational & Spatial DB', color: '#336791' },
  { name: 'RabbitMQ', tag: 'Event Messaging', color: '#ff6600' },
  { name: 'Docker', tag: 'Containerization', color: '#2496ed' },
  { name: 'React', tag: 'Component UI', color: '#61dafb' },
  { name: 'NestJS & Node.js', tag: 'Backend Services', color: '#22c55e' },
  { name: 'Prisma ORM', tag: 'Type-Safe SQL', color: '#818cf8' },
];

export const marqueeSkillsRow2 = [
  { name: 'Python & FastAPI', tag: 'Backend Services', color: '#3776ab' },
  { name: 'JUnit & Pytest', tag: 'Backend Testing', color: '#25a162' },
  { name: 'Vitest & Playwright', tag: 'Frontend & E2E Tests', color: '#facc15' },
  { name: 'IndexedDB & Socket.io', tag: 'Offline Sync & Real-Time', color: '#6366f1' },
  { name: 'Google Gemini API', tag: 'AI Features', color: '#60a5fa' },
  { name: 'GitHub Actions', tag: 'CI/CD', color: '#f05032' },
  { name: 'Express & JWT', tag: 'REST & Auth', color: '#22c55e' },
  { name: 'MySQL & SQLite', tag: 'Relational DB', color: '#00758f' },
  { name: 'Tailwind CSS', tag: 'Styling', color: '#38bdf8' },
  { name: 'PHP 8 (MVC)', tag: 'Web Publishing', color: '#777bb4' },
];

// Certifications Data Structure
