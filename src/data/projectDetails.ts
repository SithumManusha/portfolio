export interface CoreModule {
  name: string;
  desc: string;
  highlights: string[];
}

export interface TechLayer {
  layer: string;
  technologies: string[];
  role: string;
}

export interface QAHighlight {
  title: string;
  desc: string;
  icon?: string;
}

export interface VisualMetric {
  title: string;
  icon: string;
  bullets: string[];
}

export interface FinancialVisualizations {
  intro: string;
  items: VisualMetric[];
}

export interface SecurityItem {
  label: string;
  desc: string;
  icon?: string;
}

export interface SecurityArchitecture {
  title?: string;
  items: SecurityItem[];
}

export interface ExecutiveHighlight {
  icon: string;
  title: string;
  desc: string;
}

export interface SolutionPoint {
  label: string;
  desc: string;
}

export interface ProjectDetails {
  title: string;
  category: string;
  typeLabel?: string;
  statusLabel?: string;
  executiveHighlights?: ExecutiveHighlight[];
  role: string;
  methodology: string;
  tags: string[];
  description: string;
  problemStatement: string;
  solutionOverview: string;
  solutionPoints?: SolutionPoint[];
  architecture: string;
  modules: CoreModule[];
  financialVisualizations?: FinancialVisualizations;
  securityArchitecture?: SecurityArchitecture;
  qaHighlights?: QAHighlight[];
  techLayers: TechLayer[];
  databaseSchema: {
    title: string;
    tables: string[];
    description: string;
  };
  image?: string;
  github?: string;
  liveDemo?: string;
}

export const projectDetailsData: Record<string, ProjectDetails> = {
  ruwanara: {
    title: "Ruwanara Royal Majestry — Hotel & Event Reservation Platform",
    category: "Hotel & Event Reservation Platform",
    typeLabel: "Group Project (University of Moratuwa) | 2026",
    statusLabel: "Live on Vercel",
    role: "Full-Stack Developer, Hall Reservations Module",
    methodology: "Git feature branches with pull request reviews into a shared dev branch",
    tags: ["React", "Tailwind CSS", "Node.js", "Express", "Prisma ORM", "PostgreSQL (Neon)", "JWT", "PayHere", "Vercel"],
    description: "Ruwanara Royal Majestry is a hotel and event reservation platform built as a University of Moratuwa 3rd-year team project. I owned the wedding and conference hall module: hall listings with per-plate packages and add-ons, live date availability, a Book a Hall Visit flow, and the staff reservation workflow.",
    problemStatement: "Couples and event organisers need to compare halls and packages, see which dates are free, and visit a hall before booking. Staff need one place to turn those visits into confirmed reservations without two events landing on the same date.",
    solutionOverview: "Built hall listings with Silver/Gold/Platinum per-plate packages and add-ons, live date availability, and a visit booking flow with auto-confirmed time slots. Staff convert visits into reservations from a role-protected dashboard, and availability is re-checked inside a database transaction so the date is locked once the advance payment is made.",
    architecture: `React + Tailwind CSS (Vite)  ->  REST API (Node.js + Express, JWT roles)  ->  Prisma ORM  ->  PostgreSQL (Neon)
                                         |
                                         +-> PayHere advance payment -> date locked`,
    modules: [
      {
        name: "Hall Listings & Packages",
        desc: "Public pages for wedding and conference halls.",
        highlights: [
          "Hall listings with capacity, amenities and photos.",
          "Silver/Gold/Platinum per-plate packages with add-ons.",
          "Live date availability without revealing who holds a date."
        ]
      },
      {
        name: "Book a Hall Visit",
        desc: "Customers book a time slot to see a hall before reserving it.",
        highlights: [
          "Auto-confirmed visit time slots.",
          "Staff panel to manage visits and convert them into reservations."
        ]
      },
      {
        name: "Reservations & Double-Booking Protection",
        desc: "Staff reservation workflow from visit to completed event.",
        highlights: [
          "Availability re-checked inside a database transaction.",
          "Date locked once the advance payment is made (PayHere).",
          "Role-protected staff routes using JWT."
        ]
      }
    ],
    techLayers: [
      {
        layer: "Frontend",
        technologies: ["React", "Tailwind CSS"],
        role: "Hall pages, package selection, visit booking and the staff dashboard."
      },
      {
        layer: "Backend API",
        technologies: ["Node.js", "Express", "JWT"],
        role: "REST endpoints for halls, visits and reservations with role-based access."
      },
      {
        layer: "Data & Deployment",
        technologies: ["Prisma ORM", "PostgreSQL (Neon)", "Vercel"],
        role: "Transactions for safe bookings, shared Neon database, deployed on Vercel."
      }
    ],
    databaseSchema: {
      title: "Hall Module Tables (PostgreSQL via Prisma)",
      tables: ["Halls (id, name, type, capacity, basePrice, amenities)", "HallPackages (id, hallId, name, price, inclusions)", "HallVisits (id, visitReference, hallId, visitDate, startTime, endTime, status)", "HallReservations (id, reservationReference, hallId, packageId, eventDate, guestCount, totalPrice, status)"],
      description: "Relational schema for halls, packages, visits and reservations, with indexes on hall and date for availability checks."
    },
    liveDemo: "https://ruwanara-royal-majestry-backend-sigma.vercel.app/",
    github: "https://github.com/Malze-26/RuwanaraRoyalMajestry"
  },
  'automation-qa': {
    title: "AutomationExercise QA Framework",
    category: "E2E & REST API Test Automation Framework • Playwright & TypeScript",
    typeLabel: "Individual Project — QA & Test Automation | 2026",
    statusLabel: "CI/CD Passing (GitHub Actions)",
    role: "Automation Engineer (Solo Practice Project)",
    methodology: "Page Object Model (POM) & Multi-Layer Test Strategy",
    tags: ["Playwright", "TypeScript", "Page Object Model", "REST APIs", "CI/CD", "GitHub Actions", "HTML Reports", "Node.js"],
    description: "An automated testing framework for AutomationExercise.com built with Playwright, TypeScript, and the Page Object Model (POM) pattern. Features custom network interception to block intrusive third-party ads and Google Vignettes, dynamic timestamp-based fixtures to prevent test collisions, multi-layer UI and REST API test suites (status codes, JSON schemas, negative scenarios), and an automated GitHub Actions CI/CD pipeline.",
    problemStatement: "E-commerce platforms require bulletproof functional flows across user auth, catalog browsing, and cart/checkout. However, third-party ads frequently cause flaky test failures, static test fixtures cause concurrency collisions, and manual regression cycles slow down deployment.",
    solutionOverview: "Engineered an end-to-end automated testing architecture with Page Object Model classes, network route aborting for advertising domains, dynamic user registration/deletion lifecycle, and comprehensive REST API assertions.",
    architecture: `+-----------------------------------------------------------------------------------+
|                        Playwright Test Automation Runner                          |
|         playwright.config.ts  •  Single Worker  •  Headless / Headed              |
+-----------------------------------------------------------------------------------+
                                          |
                +-------------------------+-------------------------+
                |                                                   |
                v                                                   v
+-------------------------------+                   +-------------------------------+
|     UI E2E Test Suites        |                   |      REST API Test Suites     |
|  Auth, Products, Cart, Form   |                   |  GET/POST, Schema, 405, 400   |
+-------------------------------+                   +-------------------------------+
                |                                                   |
                v                                                   |
+-------------------------------+                                   |
|   Page Object Model (POM)     |                                   |
| BasePage (Ad-Block Intercept) |                                   |
| HomePage, AuthPage, CartPage  |                                   |
+-------------------------------+                                   |
                |                                                   |
                +-------------------------+-------------------------+
                                          |
                                          v
+-----------------------------------------------------------------------------------+
|                      Target: AutomationExercise.com Platform                      |
|                  UI Web Pages  •  RESTful Backend Endpoints                       |
+-----------------------------------------------------------------------------------+`,
    modules: [
      {
        name: "🛡️ Ad-Blocking Network Routing",
        desc: "Custom network interception in BasePage blocking Google Vignette and advertising scripts for 100% deterministic test execution.",
        highlights: ["Eliminates test flakiness", "Blocks intrusive overlays", "Deterministic assertions"]
      },
      {
        name: "📄 Page Object Model (POM)",
        desc: "Modular page classes separating UI locators, interaction workflows, and assertion logic for high maintainability.",
        highlights: ["Decoupled locator selectors", "Reusable interaction methods", "Strict TypeScript typings"]
      },
      {
        name: "👤 Dynamic User Lifecycle",
        desc: "Timestamp-based unique test data generation for user signup, session verification, and account deletion.",
        highlights: ["Zero test state pollution", "Dynamic credential generation", "Automated cleanup"]
      },
      {
        name: "🌐 Multi-Layer REST API Testing",
        desc: "Automated API assertions validating HTTP 200, 400, 405 status codes, JSON schema models, and negative login flows.",
        highlights: ["Schema validation", "Negative method assertions", "Form-data payload tests"]
      }
    ],
    techLayers: [
      {
        layer: "Test Framework & Runner",
        technologies: ["Playwright v1.53", "TypeScript v5.0+", "Node.js"],
        role: "Multi-worker test execution, auto-waiting mechanisms, and headless/headed runner configurations."
      },
      {
        layer: "Architecture & Design Pattern",
        technologies: ["Page Object Model (POM)", "Dynamic Fixtures", "BasePage Utilities"],
        role: "Modular page separation, strict typing, and third-party ad network route aborting."
      },
      {
        layer: "CI/CD & Reporting",
        technologies: ["GitHub Actions", "Playwright HTML Reports", "Video & Trace Artifacts"],
        role: "Continuous integration workflows, artifact archiving, and deterministic test telemetry."
      }
    ],
    databaseSchema: {
      title: "Test Execution & Coverage Structure",
      tables: ["01_auth.spec.ts (User Lifecycle)", "02_products.spec.ts (Catalog & Search)", "03_cart_checkout.spec.ts (Cart E2E)", "04_contact_us.spec.ts (Dialog & Upload)", "05_api.spec.ts (5 REST API Endpoints)"],
      description: "Comprehensive multi-tier test suite covering both end-to-end browser workflows and backend API contracts."
    },
    image: "/playwright_demo_thumbnail.webp",
    github: "https://github.com/SithumManusha/AutomationExercise-Playwright-TS"
  },
  ryzera: {
    title: "Super POS — Multi-Branch Offline-First Retail POS",
    category: "Multi-Branch Offline-First Retail POS • Offline Sync & Telemetry",
    typeLabel: "Group Project — Offline Sync & Telemetry (Mentored by Ryzera Technologies) | 2025 – 2026",
    statusLabel: "Live demo (Vercel)",
    role: "Offline Sync & Telemetry Engineer",
    methodology: "Turborepo Monorepo & Offline-First Distributed Architecture",
    tags: ["Next.js", "React", "TypeScript", "NestJS", "Node.js", "PostgreSQL", "Prisma ORM", "Socket.io", "IndexedDB", "Tailwind CSS", "Turborepo", "Jira"],
    description: "Super POS is a multi-branch offline-first retail Point of Sale (POS) system built as a group software project at the University of Moratuwa under the mentorship of Ryzera Technologies Pvt Ltd. Engineered as a Turborepo monorepo, it supports multi-tenant retail operations, RBAC, and offline-first workflows across Authentication, Billing, Inventory, Offline Sync, and Reporting. My core contribution was building the Offline Sync & Telemetry subsystem—featuring a client-side IndexedDB transaction queue (useOfflineSync), automated background synchronization with Last-Write-Wins (LWW) conflict detection and an interactive three-way resolver, and a real-time node fleet monitor with Socket.io telemetry, fleet-wide broadcast alerts, and automated audit report exports.",
    problemStatement: "Traditional cloud-dependent retail POS systems freeze or reject checkouts when physical store internet disconnects, resulting in lost sales, cashier bottleneck queues, and error-prone manual inventory reconciliations across branches.",
    solutionOverview: "Engineered an end-to-end offline-first synchronization and conflict resolution suite using browser IndexedDB (RyzeraPOSDB > offlineQueue) to buffer offline sales, stock updates, and price changes locally with auto-reconnection sync. Built background sync and batch retry pipelines (/sync/push, /sync/retry, /sync/batch-retry), Last-Write-Wins (LWW) conflict checks with an interactive 3-way resolver (Trust Local, Trust Cloud, and Smart Merge), Recharts throughput analytics, Socket.io regional node health telemetry, and remote device access revocation with PDF audit exports.",
    architecture: `+-----------------------------------------------------------------------------------+
|          Client-Side POS Terminal (Next.js, React, TypeScript, Tailwind CSS)      |
|     useOfflineSync Hook  <--->  IndexedDB (RyzeraPOSDB > offlineQueue)  <---> UI  |
+-----------------------------------------------------------------------------------+
                                          |
        REST APIs (/sync/push, /sync/retry, /sync/batch-retry) & Socket.io Telemetry
                                          v
+-----------------------------------------------------------------------------------+
|                        Central Backend (NestJS, Node.js, Zod)                     |
|    LWW Conflict Engine  |  Batch Retry Pipeline  |  Fleet Broadcast & Device Ctrl |
+-----------------------------------------------------------------------------------+
                                          |
                     Prisma ORM (ACID-Compliant Relational Layer)
                                          v
+-----------------------------------------------------------------------------------+
|                   PostgreSQL Cloud Database (Supabase) • Turborepo                |
|      Branches, Devices, Sync Queue, Conflict Logs, Sync Policies, Audit Trail     |
+-----------------------------------------------------------------------------------+`,
    modules: [
      {
        name: "💾 Client-Side Offline Queue (IndexedDB)",
        desc: "Built useOfflineSync (RyzeraPOSDB > offlineQueue) to buffer offline sales, stock updates, and price changes locally in the browser with automatic reconnection synchronization.",
        highlights: ["IndexedDB offlineQueue persistence", "Auto-reconnection background flush", "Zero checkout downtime during outages"]
      },
      {
        name: "🔄 Live Sync Queue & Error Recovery",
        desc: "Engineered background sync and batch retry pipelines (/sync/push, /sync/retry, /sync/batch-retry) to flush pending payloads and recover failed records into PostgreSQL.",
        highlights: ["Batch retry pipelines", "Payload inspection & manual retry", "Idempotent PostgreSQL ingestion"]
      },
      {
        name: "⚖️ Conflict Detection & 3-Way Resolution",
        desc: "Implemented Last-Write-Wins (LWW) conflict checks and an interactive resolver supporting Trust Local (Branch Wins), Trust Cloud (Server Wins), and Smart Merge.",
        highlights: ["Last-Write-Wins (LWW) detection", "Trust Local & Trust Cloud modes", "Smart field-level merge"]
      },
      {
        name: "📊 Sync Analytics & Throughput Intelligence",
        desc: "Built interactive Recharts dashboards tracking P50/P95/P99 sync latency, throughput trends, entity distribution, and multi-branch performance comparisons.",
        highlights: ["P50/P95/P99 latency tracking", "Recharts throughput visualization", "Branch & entity breakdown"]
      },
      {
        name: "📡 Network Topology & Fleet Broadcasts",
        desc: "Developed a live regional node health monitor with Socket.io WebSocket telemetry and real-time fleet broadcast notifications across all retail branches.",
        highlights: ["Socket.io WebSocket telemetry", "Regional node health radar", "Real-time fleet broadcasts"]
      },
      {
        name: "🛡️ Device Control, Sync Policies & Audit Trail",
        desc: "Built remote device access revocation, entity sync policy rules, runtime settings, and an activity audit log with downloadable PDF health report exports.",
        highlights: ["Remote device access revocation", "Entity sync policy rules", "Audit log & PDF health reports"]
      }
    ],
    qaHighlights: [
      {
        title: "Offline Queue & Auto-Reconnection Verification",
        desc: "Simulated complete network disconnections via Chrome DevTools to verify that offline sales, stock updates, and price changes queue in IndexedDB and flush automatically on reconnect.",
        icon: "fa-arrows-rotate"
      },
      {
        title: "3-Way Conflict Resolution Validation",
        desc: "Verified Last-Write-Wins (LWW) conflict detection and tested Trust Local, Trust Cloud, and Smart Merge resolution strategies across concurrent branch updates.",
        icon: "fa-scale-balanced"
      },
      {
        title: "Batch Retry & Error Recovery Testing",
        desc: "Tested /sync/push, /sync/retry, and /sync/batch-retry REST endpoints with Zod schema validation and Prisma ORM transaction persistence.",
        icon: "fa-vial-circle-check"
      },
      {
        title: "WebSocket Telemetry & Device Revocation Audits",
        desc: "Verified real-time Socket.io node health heartbeats, fleet broadcast delivery, remote terminal revocation, and PDF health report generation.",
        icon: "fa-shield-halved"
      }
    ],
    techLayers: [
      {
        layer: "🎨 Frontend & Client Sync",
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "IndexedDB", "Recharts"],
        role: "Client-side offline queue (useOfflineSync), interactive conflict resolver, Recharts analytics dashboards, and responsive control center UI."
      },
      {
        layer: "⚙️ Backend & Real-Time Engine",
        technologies: ["NestJS", "Node.js", "Prisma ORM", "Socket.io", "Zod", "REST APIs"],
        role: "Background sync & batch retry pipelines (/sync/push, /sync/retry, /sync/batch-retry), LWW conflict checks, and live WebSocket telemetry."
      },
      {
        layer: "🗄️ Database & Monorepo",
        technologies: ["PostgreSQL (Supabase)", "Turborepo", "Prisma Schema & Migrations"],
        role: "Multi-tenant relational persistence, branch sync logs, conflict audit trails, and unified monorepo build orchestration."
      },
      {
        layer: "🚀 Tooling & Deployment",
        technologies: ["Git & GitHub", "Jira", "Vercel Cloud", "Postman", "Chrome DevTools"],
        role: "Version control, sprint task and bug tracking in Jira, production cloud deployment, API endpoint verification, and offline network simulation."
      }
    ],
    databaseSchema: {
      title: "Relational Multi-Branch Sync Schema (PostgreSQL via Prisma ORM)",
      tables: ["branches", "devices", "sync_queue", "sync_conflicts", "sync_error_logs", "sync_policies", "broadcast_messages", "audit_logs"],
      description: "Structured with foreign-key referential integrity, branch isolation, conflict version tracking, and audit logs to guarantee consistent multi-branch synchronization."
    },
    image: "/ryzera_real_showcase.webp?v=3d",
    github: "https://github.com/Ryzera/Ryzera-POS",
    liveDemo: "https://pos-system-pos-web-app.vercel.app"
  },
  ledgerly: {
    title: "Ledgerly — Personal Finance Analytics & Collaborative Ledger",
    category: "Personal finance analytics, runway simulation, and real-time collaborative ledger.",
    typeLabel: "Individual Project | 2026",
    statusLabel: "Live demo (Vercel & Render)",
    role: "Full-Stack Software Engineer",
    methodology: "Agile Scrum & Automated CI/CD Pipeline",
    tags: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Drizzle ORM", "Vercel", "SSE", "Recharts", "Vitest (68 Tests)", "Render"],
    description: "Managing personal budgets and splitting expenses across roommates or group trips often results in tangled debts, uneven payments, and error-prone spreadsheet calculations. Ledgerly is a personal finance analytics platform and collaborative ledger featuring an algorithmic financial health scoring engine (0–100 scale) with spending velocity anomaly detection and automated budget limit alerts. It includes an interactive Recharts runway simulator to model discretionary spending cuts and major purchases across comparative 6-month cash-flow curves, plus multi-party debt simplification using a Greedy Two-Pointer algorithm across 4 split models (Equal, Percentage, Exact, Occupancy Days) with real-time SSE alerts and PDF settlement exports. Implemented JWT authentication with HttpOnly cookies, bcrypt hashing, and login rate limiting alongside end-to-end TypeScript / Drizzle ORM type safety and 68 automated Vitest unit/integration tests.",
    executiveHighlights: [
      {
        icon: "🧠",
        title: "Financial Health Scoring & Anomaly Detection",
        desc: "0–100 financial health scoring engine evaluating budget adherence, savings runway, and spending velocity anomalies (>25% surge) with proactive alerts."
      },
      {
        icon: "🎛️",
        title: "Interactive What-If Simulator",
        desc: "Stress-testing sliders for discretionary spend cuts, capital outlay impacts, net runway delta (+/- months), and 6-month Recharts cash-flow curves."
      },
      {
        icon: "🔔",
        title: "Real-Time Notification Bell",
        desc: "Reactive global notification center in header pushing live anomaly flags, budget breach warnings, and debt settlement alerts via SSE."
      },
      {
        icon: "📜",
        title: "Live Activity Audit Stream",
        desc: "Chronological collaborative audit timeline synchronizing group bill additions, split allocations, and verified payment slips in real-time."
      },
      {
        icon: "🧮",
        title: "Greedy Two-Pointer Debt Simplification",
        desc: "4 split models (Equal, Percentage, Exact, Occupancy Days) minimizing group cash transfers via a Greedy Two-Pointer algorithm."
      },
      {
        icon: "🧪",
        title: "QA & 68 Automated Vitest Tests",
        desc: "68 automated unit and integration tests across 11 files covering debt calculation, auth/session controls, health scoring, and PDF exports."
      }
    ],
    problemStatement: "Managing shared expenses across group trips, room rentals, and recurring household bills frequently results in tangled debt webs, uneven payment distributions, and error-prone manual spreadsheet calculations.",
    solutionOverview: "Engineered an end-to-end type-safe personal finance analytics platform and collaborative ledger featuring:",
    solutionPoints: [
      { label: "Financial Health Scoring & Anomaly Detection", desc: "0–100 Health Score, spending velocity surge detection (>25%), and automated budget limit alerts." },
      { label: "Interactive 'What-If' Runway Simulator", desc: "Dynamic stress sliders and 6-month comparative Recharts cash-flow curves." },
      { label: "Real-Time SSE Alerts & Audit Stream", desc: "Live Server-Sent Events notifications for bills, debts, and settlements." },
      { label: "Greedy Two-Pointer Debt Simplification", desc: "4 split models (Equal, Percentage, Exact, Occupancy Days) minimizing settlement transfers." },
      { label: "Dynamic In-Memory PDF Settlement Exports", desc: "Direct binary streaming via backend PDFKit." },
      { label: "68 Automated Vitest Tests", desc: "Unit and integration test suite running on GitHub Actions CI." }
    ],
    architecture: `+-----------------------------------------------------------------------------------+
|                        Client (React, TypeScript, Vite)                           |
|       UI Components + TailwindCSS + Recharts Charts + Live Notification Bell      |
+-----------------------------------------------------------------------------------+
                                          |
            tRPC / Typesafe API           <--->   Server-Sent Events (SSE) Bus
                                          v
+-----------------------------------------------------------------------------------+
|                        Server (Node.js & Express, tRPC)                           |
|   Health Scoring & Velocity Anomaly Engine    | Spending Anomaly Detection Engine  |
|   Greedy Two-Pointer Debt Simplifier          | PDF Settlement Reporter (PDFKit)  |
|   OWASP Session Controls (bcryptjs)           | Zod Input Validation              |
+-----------------------------------------------------------------------------------+
                                          |
                        Drizzle ORM (Type-Safe Query Layer)
                                          v
+-----------------------------------------------------------------------------------+
|                     PostgreSQL Database (Hosted on Render)                        |
|       Users, Expenses, Budgets, Groups, Splits, Settlements, Audit Events         |
+-----------------------------------------------------------------------------------+`,
    modules: [
      {
        name: "🧠 Financial Health Scoring & Anomaly Detection",
        desc: "Calculates a 0–100 financial health score with spending velocity anomaly detection (>25% spike) and automated budget breach alerts.",
        highlights: ["0–100 Health Score", "Spending Velocity Anomaly Detection", "Savings Runway Calculation", "Budget Breach Alerts"]
      },
      {
        name: "🎛️ Interactive 'What-If' Runway Simulator",
        desc: "Interactive stress-testing engine simulating discretionary spend reductions (0–50%), one-off capital purchases, and income shifts with net runway delta and 6-month projected comparative Recharts curves.",
        highlights: ["Discretionary Cut Sliders", "Capital Outlay Simulation", "Net Runway Delta (+/- Months)", "6-Month Comparative Recharts"]
      },
      {
        name: "🔔 Real-Time Notification Bell & SSE Stream",
        desc: "Global reactive notification center in header navigation pushing real-time alerts for spending anomalies, budget overages, debt settlement receipts, and group invites via Server-Sent Events.",
        highlights: ["Animated Unread Badge", "Categorized Alert Popover", "Server-Sent Events (SSE)", "Mark All as Read"]
      },
      {
        name: "📜 Live Activity Audit Stream & Shared Ledger",
        desc: "Chronological immutable event timeline tracking bill additions, AI split allocations, payment proof slips, and verified settlements in real-time.",
        highlights: ["Immutable Event Log", "Live Sync Active (SSE)", "Payment Proof Attachments", "Collaborative Audit Trail"]
      },
      {
        name: "🧮 4 Group Bill Allocation Models & Debt Matrix",
        desc: "Mathematical debt-minimization algorithms supporting 4 allocation models:",
        highlights: [
          "Equal Split: Even distribution across all group members",
          "Percentage Split: Custom percentage allocation per person (validated to 100%)",
          "Exact Amount Split: Direct cash values assigned per individual",
          "Occupancy Days Split: Trip and boarding cost allocation by exact days stayed",
          "Debt Minimization Matrix: Settle group debts with the fewest possible transactions"
        ]
      },
      {
        name: "📄 Dynamic PDF Settlement Exports",
        desc: "Instant in-memory PDF generation built with PDFKit, streaming branded downloadable settlement statements with dynamic currency formatting.",
        highlights: ["Instant PDFKit Generation", "Downloadable Statements", "In-Memory Streaming"]
      }
    ],
    financialVisualizations: {
      intro: "Ledgerly provides real-time financial insights through dynamic and reactive data visualization components built with Recharts and Tailwind CSS:",
      items: [
        {
          title: "🎛️ 'What-If' Projected Cash-Flow Curves",
          icon: "fa-chart-area",
          bullets: [
            "6-Month comparative Recharts timeline showing current vs. simulated monthly burn trajectories."
          ]
        },
        {
          title: "🍩 Spending Breakdown (Donut Charts)",
          icon: "fa-chart-pie",
          bullets: [
            "Category-wise real-time distribution with interactive hover tooltips (Amounts & percentages)."
          ]
        },
        {
          title: "📈 Budget Health & Velocity Spikes",
          icon: "fa-chart-line",
          bullets: [
            "Dynamic color-coded progress bars and anomaly flags warning users when spending crosses limits or spikes >25%."
          ]
        },
        {
          title: "👥 Debt Settlement & Group Balance Matrix",
          icon: "fa-users-viewfinder",
          bullets: [
            "Visual breakdown of net transfers, pairwise settlements, and chronological audit nodes."
          ]
        }
      ]
    },
    securityArchitecture: {
      title: "Security Architecture",
      items: [
        {
          label: "🛡️ Password Security",
          desc: "Cryptographic password hashing using bcryptjs with 12 salt rounds for zero plaintext exposure.",
          icon: "fa-shield-halved"
        },
        {
          label: "🍪 Session Protection",
          desc: "Secure, signed HTTP-only cookies mitigating XSS and session hijacking.",
          icon: "fa-cookie-bite"
        },
        {
          label: "⏳ Password Recovery",
          desc: "One-time cryptographically secure SHA-256 tokens with a 30-minute auto-expiry window.",
          icon: "fa-clock-rotate-left"
        },
        {
          label: "🗄️ Database Isolation",
          desc: "Supabase Cloud PostgreSQL protected with strict Row-Level Security (RLS) and SSL encryption.",
          icon: "fa-database"
        }
      ]
    },
    qaHighlights: [
      {
        title: "🧪 68 Automated Unit & Integration Tests",
        desc: "Vitest test suite across 11 files covering AI health scoring, What-If simulation, anomaly detection, auth state, and PDF generation.",
        icon: "fa-vial-circle-check"
      },
      {
        title: "🔄 Automated CI/CD Pipeline",
        desc: "GitHub Actions automated workflow running tests and strict TypeScript type-checks on every pull request / push.",
        icon: "fa-code-branch"
      },
      {
        title: "📡 Real-Time SSE Event Testing",
        desc: "End-to-end verification of Server-Sent Events event broadcasting for group activities, settlements, and notifications.",
        icon: "fa-network-wired"
      },
      {
        title: "☁️ 24/7 Cloud Hosting on Render",
        desc: "Containerized production deployment hosted on Render Cloud connected to Supabase PostgreSQL.",
        icon: "fa-cloud-arrow-up"
      }
    ],
    techLayers: [
      {
        layer: "🎨 Frontend",
        technologies: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Recharts", "Lucide Icons", "Shadcn UI"],
        role: "High-performance reactive user interface with What-If simulator sliders, circular health gauges, notification popovers, and audit streams."
      },
      {
        layer: "⚙️ Backend",
        technologies: ["Node.js", "Express.js", "tRPC 11", "Server-Sent Events (SSE)", "PDFKit", "Bcryptjs"],
        role: "End-to-end type-safe API routing, autonomous financial intelligence engine, real-time SSE event dispatcher, and streaming PDF report engine."
      },
      {
        layer: "🗄️ Database",
        technologies: ["PostgreSQL (Supabase Cloud)", "Drizzle ORM", "Drizzle-Kit Migrations"],
        role: "Normalized relational schemas with ACID compliance, decimal currency precision, audit trail logging, and strict data isolation."
      },
      {
        layer: "🚀 Testing & DevOps",
        technologies: ["Vitest (68 Tests)", "GitHub Actions CI/CD", "Git", "Render Cloud"],
        role: "68 automated unit/integration tests across 11 test files, CI/CD pipeline type-checking, and 24/7 containerized cloud deployment."
      }
    ],
    databaseSchema: {
      title: "Relational Financial Schema (PostgreSQL via Drizzle ORM)",
      tables: ["users", "sessions", "categories", "expenses", "budgets", "groups", "group_members", "group_splits", "settlements"],
      description: "Normalized relational schema with cascading foreign keys, decimal accuracy for currency fields, and isolated group member permissions."
    },
    image: "/ledgerly_showcase.webp?v=3d",
    github: "https://github.com/SithumManusha/Ledgerly",
    liveDemo: "https://ledgerly-nine-rust.vercel.app"
  },
  careerflow: {
    title: "CareerFlow — Full-Stack ATS Resume Analyzer & Mock Interview Platform",
    category: "Decoupled Microservices • ATS Resume Analytics & Mock Interview Studio",
    typeLabel: "Individual Project | 2026",
    statusLabel: "Live demo (Vercel & Render)",
    executiveHighlights: [
      {
        icon: "fa-solid fa-server",
        title: "Decoupled Microservices",
        desc: "Java 21 Spring Boot 3 gateway, Python 3.12 FastAPI worker, and Next.js 14 web client."
      },
      {
        icon: "fa-solid fa-brain",
        title: "Scikit-learn TF-IDF & Cosine Scoring",
        desc: "Dual-scoring ATS resume audit engine computing 0–100% job match scores and bullet rewrite suggestions."
      },
      {
        icon: "fa-solid fa-comments",
        title: "5-Round Mock Interview Simulator",
        desc: "Interactive 5-round technical mock interviews using the Google Gemini API to evaluate answers against STAR rubrics."
      },
      {
        icon: "fa-solid fa-shield-halved",
        title: "Rate Limiting, Docker CI/CD & 33 Tests",
        desc: "Token-bucket rate limiting (10 req/min), multi-stage Docker GitHub Actions CI/CD, and 33 automated tests (11 JUnit 5, 12 Pytest, 10 Playwright)."
      }
    ],
    role: "Full-Stack Software Engineer",
    methodology: "Microservices Architecture & Automated CI/CD",
    tags: ["Java 21", "Spring Boot 3", "Python 3.12", "FastAPI", "Next.js 14", "Google Gemini API", "Scikit-learn", "PostgreSQL", "Docker", "GitHub Actions", "JUnit 5", "Pytest"],
    description: "CareerFlow is a full-stack ATS resume analyzer and mock interview platform engineered with a decoupled microservices architecture uniting a Java 21 Spring Boot 3 gateway, a Python 3.12 FastAPI worker, and a Next.js 14 web client. It features a dual-scoring ATS resume audit engine using Scikit-learn TF-IDF vectorization & Cosine Similarity (0–100% job match scores and bullet rewrite suggestions), an interactive 5-round technical mock interview simulator powered by the Google Gemini API evaluating answers against STAR rubrics, token-bucket rate limiting (10 req/min), multi-stage Docker CI/CD via GitHub Actions, and 33 automated tests.",
    problemStatement: "Over 75% of software engineering applications are rejected by Applicant Tracking Systems (ATS) due to unparsed multi-column layouts, missing job-description keyword density, or weak task-oriented bullet points without quantified impact.",
    solutionOverview: "Engineered a distributed cloud talent platform providing transparent ATS scoring, instant missing-keyword gap analysis, 1-page A4 Taleo-safe CV building, automated Google XYZ bullet point rewriting, and interactive 5-round technical mock interviews backed by persistent PostgreSQL history and client rate limiting.",
    architecture: `+-----------------------------------------------------------------------------------+
|               Next.js 14 Web Frontend (React 18, Tailwind CSS, Lucide)            |
|         ATS Scanner UI  |  1-Page CV Builder  |  AI Interview Prep Studio         |
+-----------------------------------------------------------------------------------+
                                          |
                REST / JSON APIs (Protected via Rate Limiter)
                                          v
+-----------------------------------------------------------------------------------+
|                        Java 21 Spring Boot 3 Core Backend                         |
|         Auth Service (JWT)  |  Token-Bucket Rate Limiter  |  Candidate History    |
+-----------------------------------------------------------------------------------+
                  |                                               |
        Internal HTTP REST Calls                        JPA / Hibernate (HikariCP)
                  v                                               v
+-----------------------------------+           +-----------------------------------+
|      Python 3.12 FastAPI Worker   |           |    Serverless PostgreSQL (Neon)   |
|   TF-IDF + Cosine Similarity RAG  |           |   User Accounts, Scans, CV Drafts |
|   Google XYZ Bullet Point Engine  |           +-----------------------------------+
+-----------------------------------+`,
    modules: [
      {
        name: "ATS Resume Scanner (/ats-checker)",
        desc: "Analyzes resumes against job descriptions with dual scoring: Job Match % via Cosine Similarity and ATS Format Health. Categorizes missing skills into Languages, Frameworks, Databases, DevOps, and Architecture.",
        highlights: ["TF-IDF semantic vectorization", "Real-time keyword frequency audit", "Direct ATS skill transfer to CV Builder"]
      },
      {
        name: "1-Page Smart ATS CV Builder (/cv-builder)",
        desc: "Taleo-safe single-column CV builder with real-time page-budget overflow detection, contact pre-flight validation, and Google XYZ bullet re-writing (Accomplished [X] as measured by [Y], by doing [Z]).",
        highlights: ["Automated Google XYZ rewriter", "Live print & PDF export", "Cloud draft persistence in PostgreSQL"]
      },
      {
        name: "AI Mock Interview Studio (/interview-prep)",
        desc: "Generates 5 tailored technical & behavioral rounds covering JVM internals, distributed systems, database optimization, fault tolerance, and STAR scenarios with automated answer scoring and model solutions.",
        highlights: ["Hiring manager intent breakdown", "0-100% answer scoring", "Identifies missing technical concepts"]
      },
      {
        name: "Core API Gateway & Security",
        desc: "Java 21 Spring Boot 3 API gateway featuring token-bucket rate limiting (10 req/min/IP), OpenAPI / Swagger 3.0 documentation, and secure candidate session authentication.",
        highlights: ["Sub-50MB memory footprint", "Token-bucket sliding window", "Full Swagger UI interactive docs"]
      }
    ],
    qaHighlights: [
      {
        title: "33 Automated Tests (11 JUnit, 12 Pytest, 10 Playwright)",
        desc: "100% passing test suites across JUnit 5 (Spring Boot), Pytest (FastAPI NLP Worker), and Playwright (End-to-End browser flows).",
        icon: "fa-vial-circle-check"
      },
      {
        title: "Token-Bucket Rate Limiter Validation",
        desc: "Verified HTTP 429 Too Many Requests response after exceeding window limits with automated header telemetry checks.",
        icon: "fa-shield-halved"
      },
      {
        title: "TF-IDF & Cosine Precision Testing",
        desc: "Validated vector similarity thresholds, keyword clustering, and format compliance against real industry job descriptions.",
        icon: "fa-bullseye"
      },
      {
        title: "Cloud Microservices Health Telemetry",
        desc: "Monitored uptime and dynamic port binding across Render Web Services with Neon PostgreSQL connection pooling.",
        icon: "fa-cloud"
      }
    ],
    techLayers: [
      {
        layer: "🖥️ Frontend (Client)",
        technologies: ["Next.js 14 (App Router)", "React 18", "Tailwind CSS", "Lucide Icons", "TypeScript"],
        role: "Responsive single-page application with real-time A4 height monitoring, live preview, and state management."
      },
      {
        layer: "☕ Core Backend Gateway",
        technologies: ["Java 21", "Spring Boot 3.3.4", "Spring Data JPA", "Hibernate", "HikariCP", "Swagger UI"],
        role: "REST gateway, candidate session auth, sliding-window rate limiter, and cloud persistence."
      },
      {
        layer: "🐍 AI / NLP Worker",
        technologies: ["Python 3.12", "FastAPI", "Google Gemini API", "Scikit-learn", "Uvicorn", "Pytest"],
        role: "Asynchronous microservice computing TF-IDF & cosine similarity job match scores, bullet rewrites, and STAR-rubric mock interview evaluations via the Google Gemini API."
      },
      {
        layer: "🗄️ Database & Cloud DevOps",
        technologies: ["PostgreSQL", "Docker", "GitHub Actions (CI/CD)", "Vercel & Render", "JUnit 5", "Playwright"],
        role: "Multi-stage Docker CI/CD pipelines, 33 automated tests, and persistent relational storage."
      }
    ],
    databaseSchema: {
      title: "Relational Candidate & Audit Schema (PostgreSQL)",
      tables: ["user_accounts", "candidate_profiles", "job_postings", "ats_audits", "user_scan_records", "user_cv_drafts"],
      description: "Normalized relational schema with foreign-key referential integrity, candidate scan audit history, and JSONB cloud draft storage."
    },
    image: "/careerflow_showcase.webp?v=3d",
    github: "https://github.com/SithumManusha/careerflow",
    liveDemo: "https://careerflow-pink.vercel.app"
  },
  'pulse-ai': {
    title: "Pulse AI Blog Engine — Content Publishing Platform & MVC Architecture",
    category: "Content Publishing Platform & MVC Architecture",
    typeLabel: "Individual Project | 2025 – 2026",
    statusLabel: "Live demo (Render)",
    role: "Full-Stack Software Engineer",
    methodology: "Clean MVC Pattern & Automated CodeQL CI/CD",
    tags: ["PHP 8", "MySQL", "SQLite (PDO)", "Google Gemini API", "Docker", "GitHub Actions", "CodeQL", "Tailwind CSS", "Web Speech API"],
    description: "Pulse AI Blog Engine is a PHP 8 MVC content publishing platform integrating the Google Gemini API for one-click summaries, article drafting, and automated taxonomy tagging. It includes an in-browser audio narration player with variable speed controls via the Web Speech API, and is secured against SQL injection and XSS using PDO prepared statements, session-based form protection, HTML sanitization, and automated CodeQL scanning via GitHub Actions.",
    problemStatement: "Traditional content management systems (CMS) and blogging engines are static and vulnerable to common web injection attacks. Authors need faster drafting and tagging workflows, while readers benefit from quick summaries and accessible audio narration.",
    solutionOverview: "Built a clean PHP 8 MVC content publishing platform integrating the Google Gemini API for one-click summaries, article drafting, and automated taxonomy tagging. Integrated the Web Speech API for variable-speed audio narration, supported MySQL and SQLite via PDO prepared statements, and hardened forms against SQLi, CSRF, and XSS with automated GitHub Actions CodeQL scanning.",
    architecture: `+-----------------------------------------------------------------------------------+
|                         CLIENT BROWSER INTERFACE                                   |
|   Tailwind CSS UI • LocalStorage Dark/Light Mode • Web Speech API TTS • AJAX Feeds |
+-----------------------------------------+-----------------------------------------+
                                          | HTTP Request
                                          v
+-----------------------------------------------------------------------------------+
|                     APPLICATION SECURITY & ROUTER LAYER                           |
|       public/index.php • Session Guard • CSRF Token Verification • Sanitizer      |
+-----------------------------------------+-----------------------------------------+
                                          | Authenticated Request
                                          v
+-----------------------------------------------------------------------------------+
|                          MVC CONTROLLERS & SERVICES                               |
|   PostController • AuthController • CommentController • AIController (JSON API)   |
|   GeminiService (REST to Google Gemini API) • Markdown XSS Filter Helper          |
+--------------------+------------------------------------+-------------------------+
                     |                                    |
                     v                                    v
+--------------------+-------------------+   +------------+-------------------------+
|     DATA PERSISTENCE LAYER             |   |       EXTERNAL AI SERVICE            |
|   Database.php (PDO Singleton)         |   |       Google Gemini API              |
|   MySQL / SQLite (PDO Prepared)        |   |   (Summaries, Drafting, Tagging)     |
+----------------------------------------+   +--------------------------------------+`,
    modules: [
      {
        name: "Google Gemini API Publishing Assistant",
        desc: "Built a dedicated GeminiService communicating directly with Google Gemini API endpoints over REST.",
        highlights: [
          "1-Click Summaries: Generates concise article summaries for readers.",
          "Article Drafting: Generates structured blog drafts from a title prompt.",
          "Tone & Grammar Polish: Refines readability and formatting inside the editor.",
          "Automated Taxonomy Tagging: Extracts relevant category and SEO tags from article content."
        ]
      },
      {
        name: "In-Browser Web Speech Audio Narration Player",
        desc: "Integrated the browser Web Speech API to provide accessible, hands-free article narration.",
        highlights: [
          "Hands-Free Listening: Reads article content aloud directly in the browser with zero external audio latency.",
          "Variable Speed Controls: Supports adjustable playback speeds (1.0x, 1.25x, 1.5x) with play/pause/reset.",
          "Accessibility First: Enables audio listening for visually impaired readers or on-the-go reading."
        ]
      },
      {
        name: "Security & OWASP Defenses",
        desc: "Secured against SQL injection, CSRF, and XSS attacks across all controllers and forms.",
        highlights: [
          "PDO Prepared Statements: Parameterized queries across MySQL and SQLite preventing SQL injection.",
          "Session-Based Form Protection: Cryptographic CSRF token verification on all state-changing forms.",
          "HTML Sanitization: Filters unsafe markup and script vectors to prevent Stored XSS.",
          "Bcrypt Password Hashing: Secure hashing via PHP's native password_hash()."
        ]
      },
      {
        name: "Docker & CodeQL CI Pipeline",
        desc: "Containerized with Docker and protected by automated GitHub Actions CodeQL security scanning.",
        highlights: [
          "CodeQL Static Security Analysis: Automated semantic scanning on every commit and pull request.",
          "Dockerized Deployment: Portable container deployment live on Render."
        ]
      }
    ],
    techLayers: [
      {
        layer: "Presentation & Browser",
        technologies: ["Tailwind CSS", "Web Speech API", "JavaScript", "AJAX"],
        role: "Responsive mobile-first views, theme persistence, interactive modals, and variable-speed audio narration."
      },
      {
        layer: "Application & Routing",
        technologies: ["PHP 8", "MVC Pattern", "Session-Based CSRF Guard"],
        role: "Dispatches requests to dedicated controllers (Post, Auth, AI, Comment) with session protection and HTML sanitization."
      },
      {
        layer: "AI Integration",
        technologies: ["Google Gemini API", "RESTful cURL Client", "JSON"],
        role: "One-click article summaries, assisted drafting, and automated taxonomy tagging."
      },
      {
        layer: "Data, Security & DevOps",
        technologies: ["MySQL", "SQLite (PDO)", "Docker", "GitHub Actions", "CodeQL"],
        role: "PDO prepared statements, containerized Render deployment, and automated CodeQL security scanning."
      }
    ],
    databaseSchema: {
      title: "Relational Content & User Schema (MySQL / SQLite via PDO)",
      tables: ["users (id, username, email, password_hash, role, created_at)", "posts (id, user_id, title, slug, content, summary, category, status, created_at)", "comments (id, post_id, user_id, comment, created_at)", "tags (id, name, slug)", "post_tags (post_id, tag_id)"],
      description: "Normalized relational schema supporting MySQL and SQLite via PDO prepared statements with foreign key constraints."
    },
    liveDemo: "https://pulse-ai-blog-engine-enh6hzeebedkgpag.eastasia-01.azurewebsites.net",
    github: "https://github.com/SithumManusha/pulse-ai-blog-engine"
  },
  'robotic-sorting': {
    title: "Automated Robotic Sorting System — Dual-Microcontroller Mechatronic Platform",
    category: "Mechatronics & Embedded Systems • Autonomous Robotics",
    typeLabel: "Level 1 Hardware Engineering Project | 2024 – 2025",
    statusLabel: "Validated Physical Prototype (UoM FIT)",
    executiveHighlights: [
      {
        icon: "fa-solid fa-microchip",
        title: "Dual-MCU Distributed Architecture",
        desc: "Arduino Mega 2560 master conveyor & RFID controller coordinated with Arduino Uno 4-DOF inverse kinematics controller."
      },
      {
        icon: "fa-solid fa-hand-holding-hand",
        title: "98% Pick & Place Gripper Accuracy",
        desc: "Step-accurate 2-finger gripper driven by 28BYJ-48 stepper motor, ULN2003 driver, and hardware microswitch endstops."
      },
      {
        icon: "fa-solid fa-radio",
        title: "Dynamic RFID Categorization",
        desc: "MFRC522 RFID reader dynamically routing tagged components to 3 designated bin chutes via MG995 diverter servo flaps."
      },
      {
        icon: "fa-solid fa-bell",
        title: "Closed-Loop Ultrasonic Bin Safety",
        desc: "3x HC-SR04 ultrasonic sensors calculating real-time bin capacity (8.0 cm threshold), triggering LCD and piezo audio alerts."
      }
    ],
    role: "Hardware Systems & Firmware Engineer",
    methodology: "Hardware-Software Co-Design, Kinematic Calibration & Embedded Testing",
    tags: ["Embedded C++", "Arduino Mega 2560", "Arduino Uno", "UART Serial Bus", "NEMA 17 Steppers", "A4988 Drivers", "MFRC522 RFID (SPI)", "HC-SR04 Ultrasonic", "TowerPro MG995 Servos", "EasyEDA PCB"],
    description: "An autonomous sorting conveyor platform designed and constructed from the ground up. Features a 4-DOF articulated robotic arm, a dual-microcontroller distributed architecture communicating via asynchronous 9600-baud UART serial, non-contact RFID item identification, servo-driven mechanical diverter chutes, and ultrasonic bin capacity monitoring. Built and demonstrated as part of the Level 1 Hardware Project at the Faculty of Information Technology, University of Moratuwa.",
    problemStatement: "Manual parcel and component categorization in logistics facilities is labor-intensive, error-prone, and hazardous. Traditional single-MCU setups frequently suffer from latency bottlenecks and blocking motor timing delays when attempting concurrent kinematic arm trajectories and continuous high-speed conveyor scanning.",
    solutionOverview: "Engineered a distributed dual-microcontroller embedded platform. Dedicated an Arduino Uno to real-time kinematic calculations, microswitch origin homing, and step-accurate pick-and-place gripper actuation. Coupled it with an Arduino Mega 2560 managing conveyor indexing, RFID scanning, servo diversion, and closed-loop ultrasonic capacity protection synchronized via non-blocking UART events.",
    architecture: `+-----------------------------------------------------------------------------------+
|               Arduino Uno (Kinematics & Arm Trajectory Controller)                |
|       Base Stepper  |  Shoulder Stepper  |  Elbow Stepper  |  28BYJ-48 Gripper    |
|                     4x Hardware Micro-Limit Homing Endstops                       |
+-----------------------------------------------------------------------------------+
                                          |
                UART Serial Bus (9600 Baud) -- Signal: "OBJECT_DROPPED"
                                          v
+-----------------------------------------------------------------------------------+
|               Arduino Mega 2560 (Conveyor & Sorting Subsystem Master)             |
|   NEMA 17 Stepper (A4988)  |  MFRC522 RFID (SPI)  |  3x MG995 Diverter Servos     |
+-----------------------------------------------------------------------------------+
                                          |
                        Real-Time Sensor & Alert Feedback Loop
                                          v
+-----------------------------------------------------------------------------------+
|               Peripherals, Closed-Loop Safety & User Diagnostics                  |
|     3x HC-SR04 Ultrasonic Bins  |  16x2 I2C LCD (0x27)  |  Piezo Buzzer & LEDs     |
+-----------------------------------------------------------------------------------+`,
    modules: [
      {
        name: "4-DOF Articulated Robotic Arm & Gripper",
        desc: "Inverse kinematics engine computing step coordinates for Base, Shoulder, and Elbow joints. Features a custom 2-finger mechanical gripper with geared stepper drive and mechanical endstop homing calibration.",
        highlights: ["98% pick-and-place precision", "Step-accurate calibration", "Hardware microswitch zero-referencing"]
      },
      {
        name: "Synchronized Conveyor & Diverter Subsystem",
        desc: "NEMA 17 stepper-driven conveyor bed with active tensioning rollers and three MG995 high-torque servo diverter flaps routing items into classified compartments upon drop confirmation.",
        highlights: ["Sub-millimeter belt step control", "Dynamic 90-degree flap deflection", "Instant belt start on UART trigger"]
      },
      {
        name: "MFRC522 Non-Contact RFID Categorization",
        desc: "SPI-driven high-frequency RFID reader identifying unique UID credentials on items to determine target sorting bin (Group A, Group B, or Group C pass-through).",
        highlights: ["Sub-50ms UID classification", "Multi-tag lookup table", "Zero contact automated routing"]
      },
      {
        name: "Closed-Loop Bin Capacity & Safety Interlocks",
        desc: "3x HC-SR04 ultrasonic transceivers continuously sampling bin depth (8.0 cm threshold). Automatically pauses conveyor, sounds piezo buzzer alarms, and flags LCD warnings when bins reach capacity.",
        highlights: ["Autonomous overflow prevention", "Real-time 16x2 I2C diagnostics", "Hardware audio/visual alert indicators"]
      }
    ],
    qaHighlights: [
      {
        title: "98% Pick-and-Place Precision Benchmark",
        desc: "Calibrated motor step counts and gripper closing margins across 100+ trial cycles achieving repeatable drop accuracy into conveyor intake.",
        icon: "fa-bullseye"
      },
      {
        title: "Dual-MCU UART Asynchronous Signal Testing",
        desc: "Validated handshake integrity across 9600 baud serial lines ensuring zero dropped 'OBJECT_DROPPED' triggers between Uno and Mega.",
        icon: "fa-arrows-rotate"
      },
      {
        title: "Ultrasonic Threshold Distance & False-Positive Audit",
        desc: "Calibrated HC-SR04 reflection latency and debounced ultrasonic triggers to prevent false bin-full alarms during vibration.",
        icon: "fa-shield-halved"
      },
      {
        title: "Electrical Load & Power Distribution Verification",
        desc: "Audited EasyEDA single-layer PCB tracks (1mm width, 1mm clearance) under full multi-motor stall current loads.",
        icon: "fa-bolt"
      }
    ],
    techLayers: [
      {
        layer: "🦾 Arm Kinematics & Homing",
        technologies: ["Arduino Uno (ATmega328P)", "Embedded C++", "Stepper.h", "ULN2003 Driver", "SPDT Microswitches"],
        role: "Real-time joint angle trajectory sequencing, physical homing zero-calibration, and gripper grasping control."
      },
      {
        layer: "🚚 Conveyor & Actuation",
        technologies: ["Arduino Mega 2560", "NEMA 17 Stepper", "A4988 Driver", "TowerPro MG995 Servos", "Servo.h"],
        role: "Continuous belt transport, high-torque diverter flap angle control, and motor current limit optimization."
      },
      {
        layer: "📡 Telemetry & Sensing",
        technologies: ["MFRC522 RFID (SPI)", "3x HC-SR04 Ultrasonic", "16x2 LCD (LiquidCrystal_I2C)", "Piezo Buzzer"],
        role: "Non-contact UID categorization, closed-loop bin depth monitoring, and real-time status telemetry."
      },
      {
        layer: "⚡ Circuit & Hardware Fabrication",
        technologies: ["EasyEDA CAD", "Custom Single-Layer PCB", "CNC Shield v3", "12V/5V Dual Power Supply"],
        role: "Low-noise PCB track routing (1mm track/clearance), optoisolated signals, and common ground bus."
      }
    ],
    databaseSchema: {
      title: "Embedded Hardware Pinout & Interconnect Mapping",
      tables: ["Arduino Mega (Conveyor, RFID, Servos, Sensors)", "Arduino Uno (Kinematic Steppers, Gripper, Endstops)", "UART Serial Bus (Uno TX Pin 1 -> Mega RX1 Pin 19)"],
      description: "Dedicated dual-microcontroller pin assignment matrix ensuring zero pin conflicts across high-speed SPI (RFID), I2C (LCD), PWM (Servos), and UART serial buses."
    },
    image: "/robotic_sorting_3d_showcase.webp?v=3d",
    github: "https://github.com/SithumManusha/robotic-sorting-system"
  },
  'swiftdrop': {
    title: "SwiftDrop — Microservices Logistics Platform",
    category: "Microservices Architecture • Booking & Spatial Quoting",
    typeLabel: "Group Project — Booking & Spatial Quoting (UoM FIT Group 03 Zentrix) | 2026",
    statusLabel: "Live (team deployment on Google Kubernetes Engine)",
    executiveHighlights: [
      {
        icon: "fa-solid fa-server",
        title: "Java 21 & Spring Boot 3.5 Microservices",
        desc: "Customer booking & parcel lifecycle microservices with Spring Data JPA, state machine transitions, and idempotency key handling."
      },
      {
        icon: "fa-solid fa-diagram-project",
        title: "Parcel Lifecycle State Machine",
        desc: "Strict state transition engine (CREATED → PICKED_UP → IN_TRANSIT → OUT_FOR_DELIVERY → DELIVERED) with immutable status history audit trails."
      },
      {
        icon: "fa-solid fa-map-location-dot",
        title: "PostGIS Spatial Quoting & QR Tracking",
        desc: "Dynamic volumetric quoting engine, automated ZXing QR code shipping labels, and public tracking in Next.js 15 & TypeScript across island-wide delivery zones with PostGIS spatial queries."
      },
      {
        icon: "fa-solid fa-tower-broadcast",
        title: "Transactional Outbox & RabbitMQ Bus",
        desc: "Asynchronous event publishing via RabbitMQ topic exchanges with transactional outbox guarantees, backed by 31 backend JUnit tests and 97 frontend Vitest tests."
      }
    ],
    role: "Booking & Spatial Quoting (Module 3)",
    methodology: "Microservices Architecture, Contract-First APIs & Agile Teamwork",
    tags: ["Java 21", "Spring Boot 3.5", "Spring Data JPA", "Next.js 15", "TypeScript", "PostgreSQL (PostGIS)", "RabbitMQ", "Docker Compose", "JUnit 5", "Vitest", "Tailwind CSS"],
    description: "SwiftDrop is an island-wide parcel delivery and courier logistics management system designed and engineered to replace legacy manual dispatch operations. Built as a collaborative 10-person enterprise microservices platform, the system supports multi-role access (Customers, Approved Merchants, Couriers, and Dispatchers) with real-time tracking, automated assignment, and asynchronous notification workflows.",
    problemStatement: "Traditional courier operations suffer from manual phone bookings, lack of package visibility, uncoordinated courier dispatches, and loss of revenue due to inaccurate volumetric weight calculations and un-audited parcel status updates.",
    solutionOverview: "Architected a decoupled microservices platform. Implemented a robust parcel service enforcing legal lifecycle transitions, volumetric pricing with PostGIS spatial geometry, automated ZXing QR shipping labels for mobile tracking, and transactional outbox event publishing to RabbitMQ for asynchronous notifications and webhooks.",
    architecture: `+-----------------------------------------------------------------------------------+
|               Next.js 15 Client Applications (Customer / Merchant / Courier / Admin)|
+-----------------------------------------------------------------------------------+
                                          |  HTTPS / REST / SSE
                                          v
+-----------------------------------------------------------------------------------+
|                         Spring Cloud Gateway (Port 8080)                          |
|             JWT Verification  |  Rate Limiting  |  Request Tracing                |
+-----------------------------------------------------------------------------------+
       |                        |                         |
       v                        v                         v
+--------------+       +-------------------+       +-------------------+
| auth-service |       |   parcel-service  |       |  dispatch-service |
| (OAuth2/JWT) |       | (M3 State Machine)|       |  (Assignments)    |
+--------------+       +-------------------+       +-------------------+
                                | (Outbox Relay)
                                v
+-----------------------------------------------------------------------------------+
|                        RabbitMQ Topic Event Bus (Exchange)                        |
|                     Routing Key: parcel.status.changed                            |
+-----------------------------------------------------------------------------------+
       |                                |                         |
       v                                v                         v
+----------------------+     +---------------------+     +--------------------+
| notification-service |     |   realtime-service  |     |  merchant-service  |
|  (Mailpit / SMS)     |     | (WebSockets / SSE)  |     | (Webhooks + Retry) |
+----------------------+     +---------------------+     +--------------------+`,
    modules: [
      {
        name: "Customer Parcel Booking & Dynamic Quoting Engine",
        desc: "Interactive booking workflow calculating volumetric vs. actual weight tariffs across 25 Sri Lankan cities, providing instant estimates before booking confirmation with idempotency key deduplication.",
        highlights: ["Volumetric pricing (L×W×H/5000)", "Idempotent POST /api/v1/parcels", "Sub-50ms quote estimation"]
      },
      {
        name: "Parcel Lifecycle State Machine & Audit History",
        desc: "State pattern implementation validating valid lifecycle transitions (CREATED → PICKED_UP → IN_TRANSIT → OUT_FOR_DELIVERY → DELIVERED / FAILED), recording every transition in an immutable status history table.",
        highlights: ["Enforced illegal transition guards", "Comprehensive status history trail", "Spring Data saveAndFlush versioning"]
      },
      {
        name: "Automated QR Code Labels (ZXing) & Public Tracking",
        desc: "Backend ZXing QR code generation embedded into downloadable PDF shipping labels linking directly to public tracking URLs, paired with a mobile-responsive tracking timeline displaying real-time delivery milestones.",
        highlights: ["ZXing QR code label generation", "Public tracking without login", "Mobile-optimized responsive view"]
      },
      {
        name: "Transactional Outbox & Event-Driven Publishing",
        desc: "Outbox relay pattern ensuring zero lost status-change events during database transactions, publishing to RabbitMQ topic exchanges consumed by notification and realtime microservices.",
        highlights: ["At-least-once delivery guarantee", "Idempotent event consumers", "Dead-letter queue retry resilience"]
      }
    ],
    qaHighlights: [
      {
        title: "31 Backend Unit & Integration Tests (JUnit 5)",
        desc: "Exhaustive unit test coverage for ParcelController, InternalParcelController, QuoteController, and ParcelService state transitions with Mockito.",
        icon: "fa-bullseye"
      },
      {
        title: "97 Frontend Unit Tests (Vitest)",
        desc: "Comprehensive testing for customer booking forms, schema validation, role guards, and tracking resolution with 100% pass rate.",
        icon: "fa-vial-circle-check"
      },
      {
        title: "End-to-End Automated Scenarios (Playwright)",
        desc: "Automated end-to-end browser tests verifying customer booking, dispatcher assignment, courier status updates, and live tracking.",
        icon: "fa-arrows-rotate"
      },
      {
        title: "Zero-Vulnerability TypeScript & Linting",
        desc: "Clean tsc --noEmit and ESLint compilation ensuring strict type safety and consistent code quality.",
        icon: "fa-shield-halved"
      }
    ],
    techLayers: [
      {
        layer: "🌐 Presentation Tier",
        technologies: ["Next.js 15 (App Router)", "React 19", "TypeScript", "Tailwind CSS", "shadcn/ui", "Lucide Icons"],
        role: "Responsive customer booking portal, dynamic fee estimation preview, and QR label/public tracking UI."
      },
      {
        layer: "⚙️ Core Business Logic",
        technologies: ["Java 21", "Spring Boot 3.5", "Spring Data JPA", "Hibernate", "Bean Validation"],
        role: "Parcel lifecycle state machine, dynamic quoting engine, idempotency validation, and audit persistence."
      },
      {
        layer: "📡 Event Streaming & Broker",
        technologies: ["RabbitMQ", "Spring AMQP", "Transactional Outbox", "Topic Exchange"],
        role: "Asynchronous status event distribution to notification, merchant webhook, and realtime tracking services."
      },
      {
        layer: "🗄️ Persistence & Spatial Data",
        technologies: ["PostgreSQL 16", "PostGIS", "Flyway Migrations", "Docker Compose"],
        role: "Spatial polygon zone storage, point-in-polygon query resolution, and versioned schema migrations."
      }
    ],
    databaseSchema: {
      title: "Relational Parcel & Zone Spatial Schema",
      tables: ["parcels", "parcel_status_history", "idempotency_keys", "delivery_zones", "zone_pricing_rules", "outbox_events"],
      description: "PostgreSQL schema with PostGIS polygon geometry for delivery zones, foreign key integrity on status history, and transactional outbox event storage."
    },
    image: "/swiftdrop_3d_showcase.webp?v=real_home_v3",
    github: "https://github.com/RJSoori/SwiftDrop",
    liveDemo: "https://swiftdrop-zentrix.duckdns.org"
  }
};
