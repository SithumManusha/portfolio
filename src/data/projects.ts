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

export const projectsData: ProjectItem[] = [
  {
    id: 'ruwanara',
    title: 'Ruwanara Royal Majestry',
    category: 'Hotel & Event Reservation Platform · 2026',
    teamBadge: {
      type: 'duo',
      label: 'Group Project — Hall Reservations',
      role: 'Full-Stack Developer, Hall Reservations Module'
    },
    desc: 'A hotel and event reservation platform built as a University of Moratuwa 3rd-year team project with React, Tailwind CSS, Node.js, Express, Prisma and PostgreSQL (Neon). I built the wedding and conference hall module end to end: hall listings with Silver/Gold/Platinum per-plate packages and add-ons, live date availability, a "Book a Hall Visit" flow, and a role-protected staff dashboard that turns visits into reservations without double bookings.',
    myContributions: [
      'Hall Listings & Packages: Built the wedding and conference hall module end to end, with hall listings, Silver/Gold/Platinum per-plate packages with add-ons, and live date availability.',
      'Book a Hall Visit Flow: Designed a visit booking flow with auto-confirmed time slots, which staff convert into reservations from a role-protected (JWT) dashboard.',
      'No Double Bookings: Re-checked availability inside a database transaction and locked the date once the advance payment (PayHere) is made. Worked in a Git feature-branch workflow with pull requests reviewed into a shared dev branch.'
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
    id: 'ryzera',
    title: 'Super POS',
    category: 'Multi-Branch Offline-First Retail POS · 2025 – 2026',
    teamBadge: {
      type: 'duo',
      label: 'Group Project — Offline Sync & Telemetry',
      role: 'Offline Sync & Telemetry'
    },
    desc: 'A multi-branch offline-first retail POS system developed as a University of Moratuwa group project mentored by Ryzera Technologies Pvt Ltd. Engineered as a Turborepo monorepo with an IndexedDB offline transaction queue, Last-Write-Wins (LWW) conflict detection with an interactive three-way resolver, and a real-time Socket.io node fleet monitor with broadcast alerts and audit report exports.',
    myContributions: [
      'Offline-First Transaction Queue: Built a client-side IndexedDB buffer allowing branch cashiers to continue sales during network disruptions with automatic reconnection sync to PostgreSQL.',
      'Background Sync & Three-Way Conflict Resolution: Implemented Last-Write-Wins (LWW) conflict detection and an interactive three-way resolver for cross-branch consistency.',
      'Real-Time Node Fleet Monitor: Developed Socket.io telemetry for regional status tracking, fleet-wide broadcast alerts, and automated audit report exports.',
      'Team Workflow: Planned and tracked sprint tasks and bugs with the team in Jira.'
    ],
    image: '/ryzera_real_showcase.webp?v=3d',
    alt: 'Super POS Multi-Branch Offline-First Retail POS Showcase',
    tags: ['Next.js', 'React', 'TypeScript', 'NestJS', 'Node.js', 'PostgreSQL', 'Prisma ORM', 'Socket.io', 'IndexedDB', 'Tailwind CSS', 'Turborepo', 'Jira'],
    liveUrl: 'https://pos-system-pos-web-app.vercel.app',
    githubUrl: 'https://github.com/Ryzera/Ryzera-POS',
    detailsId: 'ryzera',
    featurePills: [
      { icon: 'fa-solid fa-wifi-slash', text: 'OFFLINE INDEXEDDB QUEUE' },
      { icon: 'fa-solid fa-tower-broadcast', text: 'LWW SYNC & SOCKET.IO' }
    ]
  },
  {
    id: 'swiftdrop',
    title: 'SwiftDrop',
    category: 'Microservices Logistics Platform · 2026',
    teamBadge: {
      type: 'duo',
      label: 'Group Project — Booking & Spatial Quoting',
      role: 'Booking & Spatial Quoting (Module 3)'
    },
    desc: 'A microservices logistics platform built with Java 21, Spring Boot 3.5, Spring Data JPA, Next.js 15, TypeScript, PostgreSQL (PostGIS), and RabbitMQ. Features customer booking and parcel lifecycle state machine transitions with idempotency keys, dynamic volumetric quoting across island-wide delivery zones with PostGIS spatial queries, automated ZXing QR code shipping labels & public tracking, and transactional outbox event publishing backed by 31 backend JUnit tests and 97 frontend Vitest tests.',
    myContributions: [
      'Customer Booking & Parcel Lifecycle Microservices: Built Java 21 & Spring Boot 3.5 services implementing state machine transitions, status history audit trails, and idempotency key handling.',
      'Dynamic Volumetric Quoting & QR Tracking: Developed volumetric pricing, automated ZXing QR code shipping labels, and public tracking in Next.js 15 & TypeScript across island-wide delivery zones with PostGIS spatial queries.',
      'Transactional Outbox & Automated Tests: Integrated asynchronous event publishing via RabbitMQ topic exchanges with transactional outbox guarantees, backed by 31 backend JUnit tests and 97 frontend Vitest tests.'
    ],
    image: '/swiftdrop_3d_showcase.webp?v=real_home_v3',
    alt: 'SwiftDrop Microservices Logistics Platform 3D Interface Showcase',
    tags: ['Java 21', 'Spring Boot 3.5', 'Spring Data JPA', 'Next.js 15', 'TypeScript', 'PostgreSQL (PostGIS)', 'RabbitMQ', 'Docker Compose', 'JUnit 5', 'Vitest', 'Tailwind CSS'],
    liveUrl: 'https://swiftdrop-zentrix.duckdns.org',
    githubUrl: 'https://github.com/RJSoori/SwiftDrop',
    detailsId: 'swiftdrop',
    featurePills: [
      { icon: 'fa-solid fa-server', text: 'JAVA 21 & SPRING BOOT 3.5' },
      { icon: 'fa-solid fa-route', text: 'POSTGIS & RABBITMQ OUTBOX' },
      { icon: 'fa-solid fa-qrcode', text: 'QR LABELS & 128 TESTS' }
    ]
  },
  {
    id: 'careerflow',
    title: 'CareerFlow',
    category: 'Full-Stack ATS Resume Analyzer & Mock Interview Platform · 2026',
    teamBadge: {
      type: 'solo',
      label: 'Individual Project',
      role: 'Full-Stack Software Engineer'
    },
    desc: 'A full-stack ATS resume analyzer and mock interview platform with a decoupled microservices backend: a Java 21 Spring Boot 3 gateway with token-bucket rate limiting (10 req/min), a Python 3.12 FastAPI worker computing 0–100% job match scores via Scikit-learn TF-IDF & Cosine Similarity, an interactive 5-round technical mock interview simulator using the Google Gemini API against STAR rubrics, multi-stage Docker CI/CD, and 33 automated tests (11 JUnit, 12 Pytest, 10 Playwright).',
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
    category: 'Personal Finance Analytics & Collaborative Ledger · 2026',
    teamBadge: {
      type: 'solo',
      label: 'Individual Project',
      role: 'Full-Stack Software Engineer'
    },
    desc: 'A personal finance analytics platform and collaborative ledger featuring a 0–100 financial health scoring engine with spending velocity anomaly detection and LLM-assisted insights and statement parsing (OpenAI API), an interactive Recharts 6-month runway simulator, Greedy Two-Pointer debt simplification across 4 split models (Equal, Percentage, Exact, Occupancy Days) with budget and settlement notifications and PDF settlement exports, JWT authentication (HttpOnly cookies & bcrypt hashing), and 71 automated Vitest tests.',
    image: '/ledgerly_showcase.webp?v=3d',
    alt: 'Ledgerly Personal Finance Analytics & Collaborative Ledger Showcase',
    tags: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Drizzle ORM', 'OpenAI API', 'SSE', 'Recharts', 'Vitest (71 Tests)', 'Render'],
    liveUrl: 'https://ledgerly-nine-rust.vercel.app',
    githubUrl: 'https://github.com/SithumManusha/Ledgerly',
    detailsId: 'ledgerly',
    featurePills: [
      { icon: 'fa-solid fa-brain', text: 'HEALTH SCORING & OPENAI API' },
      { icon: 'fa-solid fa-sliders', text: 'RECHARTS RUNWAY SIMULATOR' },
      { icon: 'fa-solid fa-clock-rotate-left', text: 'LIVE GROUP SYNC & 71 TESTS' }
    ]
  },
  {
    id: 'pulse-ai',
    title: 'Pulse AI Blog Engine',
    category: 'Content Publishing Platform & MVC Architecture · 2025 – 2026',
    teamBadge: {
      type: 'solo',
      label: 'Individual Project',
      role: 'Full-Stack Software Engineer'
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
