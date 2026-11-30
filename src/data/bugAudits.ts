export interface BugAudit {
  id: string;
  platform: string;
  platformIcon: string;
  platformColor: string;
  domain: string;
  categoryTag: string;
  title: string;
  category: string;
  severity: 'Critical (P1)' | 'High (P2)' | 'Medium (P3)';
  summary: string;
  environment: string;
  preconditions: string;
  stepsToReproduce: string[];
  expectedResult: string;
  actualResult: string;
  rootCauseAnalysis: string;
  systemLogs: string;
  qaRecommendation: string;
  verificationQuery?: string;
  tags: string[];
  bannerBg: string;
  bannerBorder: string;
  centerGraphic: {
    icon: string;
    iconColor: string;
    headline: string;
    subline: string;
    statusBadge: string;
    statusBg: string;
    statusColor: string;
  };
  bottomPills: string[];
  evidenceType: string;
  sourceUrl: string;
  sourceLabel: string;
}

export const bugAuditsData: Record<string, BugAudit> = {
  "amazon-cart-race": {
    id: "CASE-GITLAB-2017",
    platform: "GitLab.com",
    platformIcon: "fa-brands fa-gitlab",
    platformColor: "#fc6d26",
    domain: "Database Reliability & Recovery",
    categoryTag: "database-reliability",
    title: "Database outage and recovery-control gaps caused production data loss",
    category: "Database Operations & Disaster Recovery",
    severity: "Critical (P1)",
    summary: "A public GitLab postmortem describes a January 2017 GitLab.com outage involving accidental removal of data from the primary database and gaps in backup and recovery procedures. This portfolio entry analyzes the incident as a QA and reliability case study; it is not a claim that the issue is currently present.",
    environment: "GitLab.com, PostgreSQL primary/secondary setup, replication, backups, recovery runbooks.",
    preconditions: "Use the published GitLab postmortem and its documented timeline as the evidence source; do not test or access production systems.",
    stepsToReproduce: [
      "1. Read the public incident timeline and identify the database, replication, and recovery control points.",
      "2. Map each failure point to a testable control: environment guard, backup verification, restore drill, and runbook step.",
      "3. Review whether the proposed recovery controls have an owner, frequency, and measurable pass condition.",
      "4. Record findings as a learning-oriented defect study rather than a live production vulnerability claim."
    ],
    expectedResult: "A production recovery process should prevent destructive commands from targeting the wrong environment, verify backups, support tested restores, and provide clear runbooks for incident response.",
    actualResult: "The public postmortem reports an outage and unrecoverable data loss affecting some GitLab.com data, followed by improvements to backup, recovery, and operational controls.",
    rootCauseAnalysis: "The incident shows how operational safeguards, environment identification, replication behavior, backup coverage, and runbook clarity must be tested together rather than reviewed independently.",
    systemLogs: `[CASE STUDY] Public GitLab postmortem reviewed
[CONTROL] Primary/secondary role verification required
[CONTROL] Backup restore drill and recovery evidence required`,
    qaRecommendation: "Add destructive-operation safeguards, backup restore tests, recovery-time objectives, role verification, and tracked runbook action items to the release and operations quality plan.",
    tags: ["PostgreSQL", "Disaster Recovery", "RCA", "Runbooks", "SRE"],
    bannerBg: "radial-gradient(circle at 50% 30%, #35170c 0%, #1a0b08 60%, #080403 100%)",
    bannerBorder: "rgba(252, 109, 38, 0.4)",
    centerGraphic: {
      icon: "fa-brands fa-gitlab",
      iconColor: "#fc6d26",
      headline: "DATABASE RECOVERY CASE STUDY",
      subline: "Public GitLab postmortem • January 2017",
      statusBadge: "CONTROL GAP: RECOVERY & BACKUP",
      statusBg: "rgba(239, 68, 68, 0.15)",
      statusColor: "#f87171"
    },
    bottomPills: ["BACKUP RESTORE TESTS", "RUNBOOK CONTROLS"],
    evidenceType: "Public incident postmortem",
    sourceUrl: "https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/",
    sourceLabel: "Read GitLab postmortem"
  },
  "spotify-stream-leak": {
    id: "CASE-CF-2025",
    platform: "Cloudflare Network",
    platformIcon: "fa-solid fa-cloud",
    platformColor: "#f6821f",
    domain: "Configuration Propagation & HTTP Reliability",
    categoryTag: "platform-reliability",
    title: "Configuration-file generation defect caused intermittent HTTP 5xx failures",
    category: "Release Safety & Distributed Configuration",
    severity: "Critical (P1)",
    summary: "Cloudflare's public November 2025 incident report explains how a database-permission change produced an oversized Bot Management feature file that caused core proxy failures and elevated HTTP 5xx responses. This entry applies a QA audit lens to the published incident.",
    environment: "Cloudflare edge network, ClickHouse-generated feature files, core proxy, distributed propagation, HTTP 5xx monitoring.",
    preconditions: "Use Cloudflare's public incident report as the evidence source; do not probe Cloudflare infrastructure or attempt to reproduce the outage.",
    stepsToReproduce: [
      "1. Review the public timeline, affected services, and stated trigger in the incident report.",
      "2. Identify contract checks for generated configuration size, schema, permissions, and rollout safety.",
      "3. Design a staging test that rejects malformed or unexpectedly large files before global propagation.",
      "4. Define canary, rollback, and 5xx-alert acceptance criteria for the release pipeline."
    ],
    expectedResult: "Generated configuration should pass schema, size, compatibility, canary, and rollback checks before it reaches the full production fleet.",
    actualResult: "The public report states that an unexpectedly large feature file caused software limits to be exceeded and contributed to widespread HTTP 5xx failures until propagation was stopped and a known-good version restored.",
    rootCauseAnalysis: "The case demonstrates a distributed configuration contract failure: an upstream data-generation change was not blocked by downstream size and compatibility validation before broad rollout.",
    systemLogs: `[CASE STUDY] Cloudflare public incident report reviewed
[OBSERVED] Elevated HTTP 5xx responses
[CONTROL] Stop propagation and restore known-good configuration`,
    qaRecommendation: "Add schema and size contract tests, staged canaries, immutable known-good rollback artifacts, propagation gates, and synthetic 5xx monitoring to the quality strategy.",
    tags: ["HTTP 5xx", "Contract Testing", "Canary Release", "Rollback", "Observability"],
    bannerBg: "radial-gradient(circle at 50% 30%, #172b43 0%, #0b1728 60%, #050b14 100%)",
    bannerBorder: "rgba(246, 130, 31, 0.4)",
    centerGraphic: {
      icon: "fa-solid fa-cloud-arrow-down",
      iconColor: "#f6a04d",
      headline: "CONFIGURATION PROPAGATION FAILURE",
      subline: "Public Cloudflare incident • November 2025",
      statusBadge: "HTTP 5XX: ROLLBACK REQUIRED",
      statusBg: "rgba(239, 68, 68, 0.15)",
      statusColor: "#f87171"
    },
    bottomPills: ["SCHEMA CONTRACT TESTS", "CANARY & ROLLBACK"],
    evidenceType: "Public incident postmortem",
    sourceUrl: "https://blog.cloudflare.com/18-november-2025-outage/",
    sourceLabel: "Read Cloudflare incident report"
  },
  "notion-crdt-conflict": {
    id: "CASE-GSRE-2014",
    platform: "Google SRE Case Study",
    platformIcon: "fa-brands fa-google",
    platformColor: "#4285f4",
    domain: "Automation Safety & Distributed Systems",
    categoryTag: "automation-safety",
    title: "Unsafe automation semantics turned an empty filter into a destructive action",
    category: "API Semantics & Operational Guardrails",
    severity: "High (P2)",
    summary: "Google's SRE postmortem-culture chapter presents a case in which a decommission automation bug treated an empty list as no filter, leading to a much larger destructive action. This is a public teaching case study, not a claim about a current Google defect.",
    environment: "Automated machine decommission workflow, API filter semantics, production traffic routing, monitoring and capacity planning.",
    preconditions: "Use the Google SRE case study for learning; do not run destructive commands or interact with Google infrastructure.",
    stepsToReproduce: [
      "1. Read the public case study and document the intended meaning of an empty selection.",
      "2. Model the API contract for empty, null, invalid, and non-empty filter values.",
      "3. Add negative tests requiring a safe no-op or explicit confirmation for an empty destructive target set.",
      "4. Review idempotency, rate limits, dry-run mode, approvals, and blast-radius controls."
    ],
    expectedResult: "An empty target set should produce a safe no-op, an explicit validation error, or a confirmation gate; it must never be interpreted as all targets for a destructive action.",
    actualResult: "The public Google SRE case study describes an API bug where an empty list was treated as no filter, allowing an automation retry to affect machines beyond the intended scope.",
    rootCauseAnalysis: "The failure came from ambiguous API semantics combined with insufficient sanity checks, idempotency, and blast-radius controls around destructive automation.",
    systemLogs: `[CASE STUDY] Google SRE public example reviewed
[NEGATIVE TEST] empty target list must be safe
[CONTROL] dry-run, approval, and idempotency required`,
    qaRecommendation: "Write contract tests for empty and invalid filters, require explicit target counts, add dry-run and approval gates, make operations idempotent, and monitor blast radius.",
    tags: ["API Contract", "Negative Testing", "Idempotency", "Safety Gates", "SRE"],
    bannerBg: "radial-gradient(circle at 50% 30%, #13284a 0%, #0a1429 60%, #040814 100%)",
    bannerBorder: "rgba(66, 133, 244, 0.4)",
    centerGraphic: {
      icon: "fa-brands fa-google",
      iconColor: "#74a7ff",
      headline: "UNSAFE AUTOMATION SEMANTICS",
      subline: "Public Google SRE teaching case",
      statusBadge: "EMPTY FILTER: SAFE NO-OP REQUIRED",
      statusBg: "rgba(99, 102, 241, 0.15)",
      statusColor: "#a5b4fc"
    },
    bottomPills: ["NEGATIVE API TESTS", "BLAST-RADIUS CONTROLS"],
    evidenceType: "Public SRE case study",
    sourceUrl: "https://sre.google/workbook/postmortem-culture/",
    sourceLabel: "Read Google SRE case study"
  },
  "stripe-currency-truncation": {
    id: "LAB-OWASP-JS",
    platform: "OWASP Juice Shop",
    platformIcon: "fa-solid fa-flask-vial",
    platformColor: "#65a30d",
    domain: "Authorized Training Target & Web Security",
    categoryTag: "training-lab",
    title: "Reproducible security and validation exercises on an intentionally vulnerable web app",
    category: "Web Security Testing & Evidence Quality",
    severity: "High (P2)",
    summary: "OWASP Juice Shop is an intentionally insecure training application designed for authorized learning and security testing. This portfolio entry demonstrates a responsible bug-report workflow without claiming defects on a real commercial website.",
    environment: "Local or authorized OWASP Juice Shop instance, browser DevTools, proxy/testing tools, application logs, and a controlled test database.",
    preconditions: "Run only a local or explicitly authorized instance. Never test a third-party production website without permission.",
    stepsToReproduce: [
      "1. Start an authorized local Juice Shop instance and record the version and environment.",
      "2. Select one documented training challenge and define the expected security behavior.",
      "3. Capture minimal reproduction steps, request/response evidence, and impact without accessing unrelated data.",
      "4. Write a responsible defect report with scope, severity rationale, remediation, and retest criteria."
    ],
    expectedResult: "A controlled security test should be reproducible, scoped to the authorized target, supported by evidence, and followed by a clear remediation and retest plan.",
    actualResult: "The intentionally vulnerable training application exposes known learning challenges by design; the value of this case study is the disciplined audit and reporting method, not a claim about a live commercial service.",
    rootCauseAnalysis: "The exercise demonstrates how authorization, scope, evidence handling, impact analysis, and retesting are essential parts of a responsible QA/security workflow.",
    systemLogs: `[LAB] Authorized OWASP Juice Shop instance
[SCOPE] Local training environment only
[REPORT] Evidence captured without unrelated data access`,
    qaRecommendation: "Use isolated training targets, document authorization, preserve minimal evidence, map findings to risk, and verify remediation through a controlled retest.",
    tags: ["OWASP", "Security Testing", "Authorized Lab", "Evidence", "Jira"],
    bannerBg: "radial-gradient(circle at 50% 30%, #24340e 0%, #121c08 60%, #060a03 100%)",
    bannerBorder: "rgba(101, 163, 13, 0.4)",
    centerGraphic: {
      icon: "fa-solid fa-flask-vial",
      iconColor: "#a3e635",
      headline: "AUTHORIZED BUG REPORTING LAB",
      subline: "OWASP Juice Shop • Controlled training target",
      statusBadge: "SCOPE: LOCAL / AUTHORIZED ONLY",
      statusBg: "rgba(101, 163, 13, 0.16)",
      statusColor: "#bef264"
    },
    bottomPills: ["RESPONSIBLE TESTING", "EVIDENCE & RETEST"],
    evidenceType: "Authorized training target",
    sourceUrl: "https://owasp.org/www-project-juice-shop/",
    sourceLabel: "Read OWASP Juice Shop project"
  }
};

// Skills Data Structure
