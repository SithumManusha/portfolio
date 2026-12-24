export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  teamBadge?: {
    type: 'duo' | 'solo';
    label: string;
    role: string;
  };
  desc: string;
  myContributions?: string[];
  image: string;
  alt: string;
  tags: string[];
  liveUrl?: string;
  githubUrl: string;
  detailsId: string;
  featurePills: { icon: string; text: string }[];
}

// The first five follow the SE CV: same projects, same order (newest first), same claims.
export const projectsData: ProjectItem[] = [
  {
    id: 'ruwanara',
    title: 'Ruwanara Royal Majestry',
    category: 'Hotel & Event Reservation Platform · 2026',
    teamBadge: {
      type: 'duo',
      label: 'Team Project',
      role: 'Full-Stack Developer'
    },
    desc: 'A hotel website built by a team where guests book rooms and hall visits online and staff manage the reservations. Built with React, Tailwind CSS, Node.js, Express, Prisma and PostgreSQL (Neon). I developed the wedding and conference hall module, from the hall pages and visit booking to staff-created reservations.',
    myContributions: [
      'Hall Module: Developed the wedding and conference hall module in React, Express and Prisma for 2 halls, with 3 per-plate package tiers, online visit booking in 8 one-hour slots per day, and staff-created reservations after the visit.',
      'No Double Bookings: Prevented double bookings by locking the hall row and re-checking time overlaps in one Prisma transaction.',
      'Automated Tests: Wrote 9 automated tests covering overlap, pricing and input validation.'
    ],
    image: '/ruwanara_showcase.webp?v=2',
    alt: 'Ruwanara Royal Majestry Hotel & Event Reservation Platform — Wedding Hall',
    tags: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'Prisma ORM', 'PostgreSQL (Neon)', 'JWT', 'PayHere', 'Vercel'],
    liveUrl: 'https://ruwanara-royal-majestry-backend-sigma.vercel.app/',
    githubUrl: 'https://github.com/Malze-26/RuwanaraRoyalMajestry',
    detailsId: 'ruwanara',
    featurePills: [
      { icon: 'fa-solid fa-champagne-glasses', text: 'HALL PACKAGES & VISITS' },
      { icon: 'fa-solid fa-lock', text: 'TRANSACTION-SAFE BOOKING' }
    ]
  },
  {
    id: 'swiftdrop',
    title: 'SwiftDrop',
    category: 'Microservices Logistics Platform · 2026',
    teamBadge: {
      type: 'duo',
      label: 'Team Project — Parcels & Pricing',
      role: 'Full-Stack Developer'
    },
    desc: 'A parcel delivery system built by a team as Spring Boot microservices, where customers book and track parcels, dispatchers assign them and couriers deliver them. Built with Java, Spring Boot, Next.js, TypeScript, PostgreSQL (PostGIS) and RabbitMQ. I worked on the parcels and pricing module.',
    myContributions: [
      'Parcel Lifecycle: Protected the parcel service against duplicate orders and invalid status changes across 7 parcel states by using idempotency keys and a state machine in Java Spring Boot, and wrote 26 JUnit tests for it.',
      'Price Quotes: Built a Spring Boot quote engine with 3 pricing strategies (flat, weight-tiered, express).',
      'Parcel Events: Recorded 3 parcel event types in a transactional outbox for RabbitMQ.'
    ],
    image: '/swiftdrop_3d_showcase.webp?v=real_home_v3',
    alt: 'SwiftDrop Microservices Logistics Platform 3D Interface Showcase',
    tags: ['Java 21', 'Spring Boot 3.5', 'Spring Data JPA', 'Next.js 15', 'TypeScript', 'PostgreSQL (PostGIS)', 'RabbitMQ', 'Docker Compose', 'JUnit 5', 'Vitest', 'Tailwind CSS'],
    liveUrl: 'https://swiftdrop-zentrix.duckdns.org',
    githubUrl: 'https://github.com/RJSoori/SwiftDrop',
    detailsId: 'swiftdrop',
    featurePills: [
      { icon: 'fa-solid fa-server', text: 'JAVA & SPRING BOOT' },
      { icon: 'fa-solid fa-route', text: 'STATE MACHINE & QUOTES' },
      { icon: 'fa-solid fa-vial', text: '26 JUNIT TESTS' }
    ]
  },
  {
    id: 'careerflow',
    title: 'CareerFlow',
    category: 'Resume Analyzer & Mock Interview Platform · 2026',
    teamBadge: {
      type: 'solo',
      label: 'Individual Project',
      role: 'Full-Stack Developer'
    },
    desc: 'A web app that checks how well a CV matches a job description and helps job seekers practise for interviews. It has a Next.js frontend, a Java Spring Boot backend and a Python FastAPI worker, with PostgreSQL, Docker and GitHub Actions.',
    myContributions: [
      'CV Match Scoring: Scores a CV on a 100-point scale by combining keyword coverage (75%) and TF-IDF cosine similarity (25%) in Python FastAPI.',
      'Mock Interview: A 5-round mock interview that uses the Google Gemini API.',
      'Backend & Tests: A Dockerised Java Spring Boot backend with login, scan history and a rate limiter of 10 requests per minute, with 33 automated tests across the project (11 JUnit, 12 Pytest, 10 Playwright).'
    ],
    image: '/careerflow_showcase.webp?v=3d',
    alt: 'CareerFlow Full-Stack ATS Resume Analyzer & Mock Interview Platform',
    tags: ['Java 21', 'Spring Boot 3', 'Python 3.12', 'FastAPI', 'Next.js 14', 'Google Gemini API', 'Scikit-learn', 'PostgreSQL', 'Docker', 'GitHub Actions', 'JUnit 5', 'Pytest'],
    liveUrl: 'https://careerflow-pink.vercel.app',
    githubUrl: 'https://github.com/SithumManusha/careerflow',
    detailsId: 'careerflow',
    featurePills: [
      { icon: 'fa-solid fa-brain', text: 'TF-IDF & GOOGLE GEMINI API' },
      { icon: 'fa-solid fa-server', text: 'JAVA 21, FASTAPI & 33 TESTS' }
    ]
  },
  {
    id: 'ledgerly',
    title: 'Ledgerly',
    category: 'Personal Finance & Shared Expense Tracker · 2026',
    teamBadge: {
      type: 'solo',
      label: 'Individual Project',
      role: 'Full-Stack Developer'
    },
    desc: 'A web app where users track their spending and budgets, and split shared bills with a group. It also has a what-if simulator that projects cash flow over 6 months, budget and settlement notifications, and PDF settlement reports.',
    myContributions: [
      'Group Bill Splitting: 4 split methods (equal, percentage, fixed amount, occupancy days) in React, TypeScript and Express, with a PDF settlement report that lists who should pay whom.',
      'Financial Health Score: A rule-based 100-point score from budgets, savings and spending stability.',
      'Security & Tests: Accounts secured by bcrypt password hashing and HTTP-only cookies, and 71 automated Vitest tests run in GitHub Actions.'
    ],
    image: '/ledgerly_showcase.webp?v=3d',
    alt: 'Ledgerly Personal Finance Analytics & Collaborative Ledger Showcase',
    tags: ['React', 'TypeScript', 'Node.js', 'Express', 'tRPC', 'PostgreSQL', 'Drizzle ORM', 'Tailwind CSS', 'Recharts', 'Vitest', 'GitHub Actions', 'Vercel'],
    liveUrl: 'https://ledgerly-nine-rust.vercel.app',
    githubUrl: 'https://github.com/SithumManusha/Ledgerly',
    detailsId: 'ledgerly',
    featurePills: [
      { icon: 'fa-solid fa-users', text: '4 BILL SPLIT METHODS' },
      { icon: 'fa-solid fa-sliders', text: 'WHAT-IF SIMULATOR' },
      { icon: 'fa-solid fa-vial', text: '71 VITEST TESTS' }
    ]
  },
  {
    id: 'ryzera',
    title: 'Super POS',
    category: 'Multi-Branch Offline-First Retail POS · 2025 – 2026',
    teamBadge: {
      type: 'duo',
      label: 'Team Project — Offline Sync',
      role: 'Full-Stack Developer'
    },
    desc: 'A multi-branch retail POS system that continues operating during internet outages, built by a team at the University of Moratuwa and mentored by Ryzera Technologies Pvt Ltd. It is a Turborepo monorepo with Next.js, NestJS, PostgreSQL and Prisma. I worked on the offline sync section and real-time notifications.',
    myContributions: [
      'Offline Sync: Developed offline record tracking across 3 sync states (pending, synced, failed) by building the sync section frontend in Next.js and React, and a NestJS sync API with email alerts after 3 failed attempts.',
      'Offline Queue & Conflicts: Contributed to the IndexedDB offline queue and Last-Write-Wins (LWW) conflict resolution.',
      'Real-Time Notifications: Built a Socket.io gateway for in-app notifications, alongside NestJS endpoints for settings and backups.',
      'Team Workflow: Planned and tracked sprint tasks and bugs with the team in Jira.'
    ],
    image: '/ryzera_real_showcase.webp?v=3d',
    alt: 'Super POS Multi-Branch Offline-First Retail POS Showcase',
    tags: ['Next.js', 'React', 'TypeScript', 'NestJS', 'Node.js', 'PostgreSQL', 'Prisma ORM', 'Socket.io', 'IndexedDB', 'Tailwind CSS', 'Turborepo', 'Jira'],
    liveUrl: 'https://pos-system-pos-web-app.vercel.app',
    githubUrl: 'https://github.com/Ryzera/Ryzera-POS',
    detailsId: 'ryzera',
    featurePills: [
      { icon: 'fa-solid fa-rotate', text: 'OFFLINE SYNC' },
      { icon: 'fa-solid fa-tower-broadcast', text: 'NESTJS & SOCKET.IO' }
    ]
  },
  {
    id: 'pulse-ai',
    title: 'Pulse AI Blog Engine',
    category: 'Content Publishing Platform & MVC Architecture · 2025 – 2026',
    teamBadge: {
      type: 'solo',
      label: 'Individual Project',
      role: 'Full-Stack Developer'
    },
    desc: 'A PHP 8 MVC content publishing platform integrating the Google Gemini API for one-click summaries, article drafting, and automated taxonomy tagging. Includes an in-browser audio narration player with variable speed controls via the Web Speech API, and is secured against SQL injection and XSS using PDO prepared statements, session-based form protection, HTML sanitization, and automated CodeQL scanning.',
    image: '/pulse_ai_3d_showcase.webp?v=3d',
    alt: 'Pulse AI Blog Engine Content Publishing Platform & MVC Showcase',
    tags: ['PHP 8', 'MySQL', 'SQLite (PDO)', 'Google Gemini API', 'Docker', 'GitHub Actions', 'CodeQL', 'Tailwind CSS', 'Web Speech API'],
    liveUrl: 'https://pulse-ai-blog-engine-enh6hzeebedkgpag.eastasia-01.azurewebsites.net',
    githubUrl: 'https://github.com/SithumManusha/pulse-ai-blog-engine',
    detailsId: 'pulse-ai',
    featurePills: [
      { icon: 'fa-solid fa-brain', text: 'GOOGLE GEMINI API' },
      { icon: 'fa-solid fa-headphones', text: 'WEB SPEECH AUDIO PLAYER' },
      { icon: 'fa-solid fa-shield-halved', text: 'PDO, OWASP & CODEQL' }
    ]
  },
  {
    id: 'automation-qa',
    title: 'AutomationExercise QA Framework',
    category: 'E2E & REST API Test Automation Framework · 2026',
    teamBadge: {
      type: 'solo',
      label: 'Individual Project',
      role: 'Automation Engineer (Solo Practice Project)'
    },
    desc: 'A test automation framework for AutomationExercise.com built with Playwright, TypeScript, and the Page Object Model (POM). Features custom network route interception to eliminate flaky third-party ad scripts, dynamic timestamp-based fixtures, multi-layer UI and REST API test suites (status codes, JSON schemas, negative scenarios), and a continuous GitHub Actions CI/CD pipeline.',
    image: '/playwright_demo_thumbnail.webp',
    alt: 'AutomationExercise QA Framework Playwright TypeScript Showcase',
    tags: ['Playwright', 'TypeScript', 'Page Object Model (POM)', 'REST APIs', 'CI/CD', 'GitHub Actions', 'HTML Reports', 'Node.js'],
    githubUrl: 'https://github.com/SithumManusha/AutomationExercise-Playwright-TS',
    detailsId: 'automation-qa',
    featurePills: [
      { icon: 'fa-solid fa-robot', text: 'PLAYWRIGHT & POM' },
      { icon: 'fa-solid fa-network-wired', text: 'REST API & AD-BLOCK' },
      { icon: 'fa-solid fa-code-branch', text: 'GITHUB ACTIONS CI' }
    ]
  },
  {
    id: 'robotic-sorting',
    title: 'Robotic Sorting System',
    category: 'Dual-MCU Mechatronics & Autonomous Conveyor Platform · 2025',
    teamBadge: {
      type: 'duo',
      label: 'Group Project (UoM FIT - Microbotics)',
      role: 'Lead Firmware & Mechatronics Architect'
    },
    desc: 'An autonomous sorting conveyor platform combining a 4-DOF robotic arm, dual-microcontroller distributed architecture (Arduino Mega + Uno), RFID categorization, and closed-loop ultrasonic capacity monitoring. Calibrated for 98% pick-and-place precision and non-blocking UART coordination.',
    myContributions: [
      'Two-Finger Mechanical Gripper: Designed articulated gripper powered by 28BYJ-48 stepper motor & ULN2003 driver, optimized for lightweight payload balance.',
      'Precision Firmware Calibration: Programmed Arduino C++ step routines (openGripper/closeGripper) achieving 98% pick-and-place precision without slipping or crushing.',
      'Conveyor Assembly & Timing Sync: Built structural conveyor frame, aligned roller pulley tension, and synchronized item drop timing with continuous belt feed.'
    ],
    image: '/robotic_sorting_3d_showcase.webp?v=3d',
    alt: 'Automated Robotic Sorting System 3D CAD, Robotic Arm & Full Conveyor Belt Showcase',
    tags: ['Embedded C++', 'Arduino Mega', 'Arduino Uno', 'UART Serial', 'NEMA 17 Stepper', 'RFID (SPI)', 'HC-SR04 Ultrasonic', 'EasyEDA PCB'],
    githubUrl: 'https://github.com/SithumManusha/robotic-sorting-system',
    detailsId: 'robotic-sorting',
    featurePills: [
      { icon: 'fa-solid fa-microchip', text: 'DUAL-MCU UART BUS' },
      { icon: 'fa-solid fa-robot', text: '98% PICK & PLACE' }
    ]
  }
];
