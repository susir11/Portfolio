import { ExperienceItem, ProjectItem, RcaCase, SkillCategory, EducationItem } from '../types/portfolio';

export const personalInfo = {
  name: 'Susir Paudel',
  title: 'IT Operations & Production Support',
  subtitle: 'IT Operations and Support professional with nearly 2 years of production support for live fintech payment systems, Grafana monitoring, Microsoft 365 & network troubleshooting, and AI-driven process automation.',
  location: 'Kathmandu, Nepal',
  phone: '+977-9867016943',
  email: 'susir.poudel91@gmail.com',
  secondaryEmail: 'susir.codes@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/susir11',
  github: 'https://github.com/susir11',
  resumePdfUrl: '/assets/aistudio/Resume_-_Susir_Paudel_-_Emirates_c410bb70.pdf',
  summary: `IT Operations and Support professional with nearly 2 years of production support for live fintech payment systems at a licensed money-transfer operator, restoring service within SLA through incident analysis, root cause analysis, and monitoring in Grafana. Troubleshoots issues across application, API, database, and network layers, supports Microsoft 365 users, and maintains records of company systems and IT assets. Coordinates with engineering, vendors, compliance, and business teams during incidents, releases, and rollouts, and drives AI-based automation of routine operational processes.`,
};

export const keyMetrics = [
  { value: '99.9%', label: 'SLA Uptime Maintained', subtext: 'Live Grafana transaction monitoring' },
  { value: 'L1 / L2', label: 'Full-Stack Triage', subtext: 'Application, API, DB & network layers' },
  { value: '~2 Years', label: 'FinTech Production Ops', subtext: 'Licensed money-transfer operator' },
  { value: 'AI & LLM', label: 'Trainer, Evaluator & Ops', subtext: 'SxS rubric QA & workflow automation' },
];

export const experienceData: ExperienceItem[] = [
  {
    id: 'isend-money-transfer',
    role: 'Senior IT and Operations Officer',
    company: 'iSend Money Transfer',
    location: 'Kathmandu, Nepal',
    period: 'Jan 2026 – Present',
    tagline: 'Fintech Solutions, Internal Transfer',
    highlights: [
      'Provide tier-1 and tier-2 production support for live digital payment systems, monitoring transaction processing in Grafana and maintaining 99.9% uptime against SLA targets.',
      'Lead root cause analysis on transaction failures alongside engineering to close out backend defects, and support UAT for new features by tracking defects and monitoring stability after each release.',
      'Work with compliance to assess process-level risk and confirm secure handling of financial data, and support the accounts team on reconciliation tracking and operational reporting.',
      'Support onboarding and integration of new payment services and partners, contribute to system/feature enhancement planning and UI/UX input, and act as the operational point of contact between IT, vendors, and business teams during incidents, releases, and rollouts.',
      'Maintain records of company systems and IT assets, keeping configuration and asset details current and accurate.',
      'Troubleshoot network connectivity and Microsoft 365 issues for internal users, restoring access and minimizing disruption to daily operations.',
      'Plan and implement AI-driven automation of operational processes within iSend’s systems, identifying manual workflows suited to automation and coordinating with engineering on design and rollout.'
    ],
    skills: [
      'Grafana',
      'Production Support (L1/L2)',
      'Root Cause Analysis',
      'SLA Management',
      'UAT & Release Support',
      'IT Assets & Configuration Records',
      'Microsoft 365 & Network Support',
      'AI-Driven Process Automation',
      'Financial Reconciliation'
    ],
    playbook: {
      monitoringTools: [
        'Grafana Live Dashboards',
        'API & Database Transaction Logs',
        'Postman API Validation',
        'Microsoft 365 & Network Diagnostics'
      ],
      incidentProtocol: 'Tier-1/Tier-2 troubleshooting across application, API, database, and network layers; operational point of contact across IT, vendors, and business teams during incidents, releases, and rollouts.',
      complianceScope: 'Process-level risk assessment with compliance, secure handling of financial data, reconciliation tracking, IT asset configuration governance, and AI workflow automation rollout.'
    }
  },
  {
    id: 'invisible-technologies',
    role: 'AI Trainer & Technical Evaluator (Contract)',
    company: 'Invisible Technologies, Inc.',
    location: 'Meridial Marketplace | Remote',
    period: 'Oct 2026 – Present',
    tagline: 'Meridial Marketplace · Side-by-Side (SxS) AI Evaluation & Rubric QA',
    highlights: [
      'Conducted structured side-by-side (SxS) evaluations of AI responses against rubrics covering accuracy, completeness, instruction adherence, clarity, and safety.',
      'Documented evidence-backed justifications and root-cause observations for response flaws, edge cases, and specification gaps across multi-turn prompts.',
      'Maintained strict rubric compliance, accurate time logging, and consistent quality standards across task workflows.'
    ],
    skills: [
      'AI/LLM Response Evaluation',
      'Side-by-Side (SxS) Analysis',
      'Rubric-Based Quality Assessment',
      'Root-Cause Observations',
      'Multi-Turn Prompt Auditing'
    ],
    playbook: {
      monitoringTools: [
        'Meridial Marketplace Evaluation Platform',
        'Multi-Turn Prompt Rubrics',
        'Quality Calibration Checklists'
      ],
      incidentProtocol: 'Systematic edge-case isolation, specification gap reporting, and evidence-backed root-cause documentation for AI response flaws.',
      complianceScope: 'Strict adherence to accuracy, completeness, instruction compliance, clarity, safety rubrics, and accurate time logging.'
    }
  },
  {
    id: 'paaspay',
    role: 'Operations Executive',
    company: 'PaaSPay (Fintech Solutions)',
    location: 'Kathmandu, Nepal',
    period: 'Nov 2024 – Jan 2026',
    tagline: 'Live fintech payment platform operations on Ubuntu 22.04 LTS',
    highlights: [
      'Supported day-to-day operations of a live fintech payment platform running on Ubuntu 22.04 LTS.',
      'Assisted with financial reconciliation and merchant support queries.',
      'Investigated production issues, assessed operational risk, and reported findings to stakeholders, coordinating with cross-functional teams to keep daily workflows on track.'
    ],
    skills: [
      'Ubuntu 22.04 LTS',
      'Financial Reconciliation',
      'Merchant Support',
      'Operational Risk Assessment',
      'Production Issue Investigation',
      'Stakeholder Reporting'
    ],
    playbook: {
      monitoringTools: ['Ubuntu 22.04 LTS Server Logs', 'SQL Transaction Validation Queries', 'Merchant Reconciliation Ledgers'],
      incidentProtocol: 'Production issue investigation, merchant support query resolution, and cross-functional escalation to keep daily workflows on track.',
      complianceScope: 'Operational risk assessment, financial reconciliation accuracy, and structured stakeholder reporting.'
    }
  },
  {
    id: 'broadway-infosys',
    role: 'Java Trainee',
    company: 'Broadway Infosys',
    location: 'Kathmandu, Nepal',
    period: 'Apr 2024 – Jun 2024',
    tagline: 'Spring Boot, Hibernate & Enterprise Java Development',
    highlights: [
      'Built REST APIs and CRUD operations using Spring Boot and Hibernate.',
      'Applied layered architecture (Controller–Service–Repository) and OOP principles across sample projects.',
      'Used IntelliJ IDEA, Eclipse, and Maven for development and build management.'
    ],
    skills: [
      'Java',
      'Spring Boot',
      'Hibernate',
      'REST APIs',
      'Layered Architecture',
      'OOP',
      'IntelliJ IDEA',
      'Eclipse',
      'Maven'
    ],
    playbook: {
      monitoringTools: ['IntelliJ IDEA', 'Eclipse', 'Maven Build Management'],
      incidentProtocol: 'Controller–Service–Repository debugging, CRUD endpoint testing, and build lifecycle verification.',
      complianceScope: 'Clean OOP design, layered separation of concerns, and structured REST API payloads.'
    }
  }
];

export const projectsData: ProjectItem[] = [
  {
    id: 'ripple-paygate',
    title: 'Microservices-Based Payment System (ripple-paygate)',
    tagline: 'ripple-paygate · Containerized Microservices & eSewa Sandbox Integration',
    description: 'Containerized microservices architecture for scalable transaction processing featuring Netflix Eureka service discovery, a reactive Spring Cloud Gateway with JWT validation, Resilience4j circuit breaking, PostgreSQL persistence, and end-to-end eSewa sandbox digital wallet payment verification.',
    technologies: [
      'Java',
      'Spring Boot',
      'Spring Cloud Gateway (Reactive)',
      'Netflix Eureka',
      'Spring Security (JWT)',
      'Resilience4j',
      'PostgreSQL',
      'Docker',
      'eSewa Sandbox'
    ],
    highlights: [
      'Built a containerized microservices architecture for scalable transaction processing, using Eureka for service discovery and a reactive API Gateway with JWT-based request validation.',
      'Added fault tolerance to the payment service with the Resilience4j circuit breaker pattern, and designed the end-to-end flow: Client → API Gateway (JWT validation) → Payment Service → PostgreSQL.',
      'Integrated the payment flow with the eSewa sandbox (one of Nepal\'s leading digital wallets) to process and verify test wallet payments end to end.'
    ],
    metrics: [
      { label: 'Discovery', value: 'Netflix Eureka' },
      { label: 'Gateway', value: 'Reactive + JWT' },
      { label: 'Resilience', value: 'Resilience4j' },
      { label: 'Wallet Flow', value: 'eSewa Sandbox' }
    ],
    architectureSteps: [
      {
        step: 1,
        title: 'Client Payment Request',
        description: 'Client initiates a payment request carrying JWT credentials and transaction payload.',
        tech: 'HTTPS / JSON / Bearer JWT',
        badge: 'Ingress'
      },
      {
        step: 2,
        title: 'Reactive API Gateway',
        description: 'Spring Cloud Gateway (Reactive) performs JWT-based request validation and routes traffic downstream.',
        tech: 'Spring Cloud Gateway + JWT',
        badge: 'Edge Router'
      },
      {
        step: 3,
        title: 'Netflix Eureka Registry',
        description: 'Handles dynamic service discovery and registration across containerized microservices.',
        tech: 'Netflix Eureka',
        badge: 'Discovery'
      },
      {
        step: 4,
        title: 'Payment Service & Circuit Breaker',
        description: 'Executes core payment logic protected by the Resilience4j circuit breaker pattern for fault tolerance.',
        tech: 'Spring Boot + Resilience4j',
        badge: 'Core Engine'
      },
      {
        step: 5,
        title: 'PostgreSQL Persistence',
        description: 'Persists payment records and transaction state reliably inside containerized PostgreSQL.',
        tech: 'PostgreSQL + Docker',
        badge: 'Database'
      },
      {
        step: 6,
        title: 'eSewa Sandbox Wallet',
        description: 'Integrates the payment flow with the eSewa sandbox to process and verify test digital wallet payments end to end.',
        tech: 'eSewa Sandbox API',
        badge: 'Wallet E2E'
      }
    ],
    githubUrl: 'https://github.com/susir11',
    demoNote: 'Containerized with Docker and verified end to end with eSewa sandbox test wallet payments.'
  }
];

export const rcaCaseStudies: RcaCase[] = [
  {
    id: 'rca-1',
    title: 'Upstream Partner Gateway Timeout & Retry Storm',
    category: 'Network',
    severity: 'P1 - High',
    symptom: 'Transaction failure spike to 14% on international corridor during evening peak; merchant retries caused queue backup.',
    investigation: 'Traced Grafana latency spikes on partner bank API endpoint (>15,000ms timeouts). Identified that clients were re-issuing duplicate requests with different reference IDs.',
    rootCause: 'Upstream banking gateway experienced connection pool exhaustion; our payment gateway lacked aggressive circuit breaking and exponential backoff.',
    resolution: 'Configured Resilience4j circuit breaker with 5s timeout, tripped corridor to secondary liquidity partner, and returned queued pending state with idempotency lock.',
    preventativeAction: 'Enforced client-side mandatory idempotency keys and automated health-check fallback routing in gateway.'
  },
  {
    id: 'rca-2',
    title: 'Cross-Border FX Conversion Precision Discrepancy',
    category: 'Data Precision',
    severity: 'P2 - Medium',
    symptom: 'Accounts team flagged a recurring 0.01 NPR discrepancy in daily 3-way reconciliation on high-volume micro-transfers.',
    investigation: 'Audited transactional database records against incoming merchant API payloads and payment engine calculation logs.',
    rootCause: 'Intermediate currency conversion was utilizing IEEE 754 floating-point double arithmetic instead of fixed-point arbitrary precision.',
    resolution: 'Refactored monetary arithmetic to Java BigDecimal with HALF_EVEN (Banker’s Rounding) and synced precision with partner bank rate decimals.',
    preventativeAction: 'Added automated unit tests asserting zero rounding deviation across 100,000 random transaction denominations.'
  },
  {
    id: 'rca-3',
    title: 'PostgreSQL HikariCP Connection Pool Exhaustion Under Peak Load',
    category: 'Concurrency',
    severity: 'P1 - High',
    symptom: 'Intermittent HTTP 500 errors "Connection is not available, request timed out after 30000ms" during promotional campaign.',
    investigation: 'Monitored Grafana JVM and HikariCP active vs idle connection graphs; noticed connections staying busy long after query execution.',
    rootCause: 'A newly released transaction verification audit method opened a secondary read transaction inside a long-running external HTTP API call without closing the session.',
    resolution: 'Extracted the external HTTP verification outside the @Transactional boundary and adjusted HikariCP maximumPoolSize with connection leak detection.',
    preventativeAction: 'Established strict code-review guideline: Never execute network I/O or partner API calls within an active database transaction.'
  }
];

export const skillCategories: SkillCategory[] = [
  {
    category: 'IT Operations',
    skills: [
      { name: 'Production Support (L1/L2)', level: 'Expert', context: 'Restoring live payment services within SLA across app, API, DB & network' },
      { name: 'System Monitoring (Grafana)', level: 'Advanced', context: 'Transaction processing telemetry, alerting, and post-release stability' },
      { name: 'Incident, UAT & Release Support', level: 'Expert', context: 'Incident management, defect tracking, and SLA management' },
      { name: 'IT Asset & Configuration Records', level: 'Advanced', context: 'Keeping company system records and IT asset details current and accurate' },
      { name: 'Network & Microsoft 365 Support', level: 'Advanced', context: 'Resolving internal connectivity and Microsoft 365 access issues' }
    ]
  },
  {
    category: 'Fintech & Payments',
    skills: [
      { name: 'Digital Payment Processing', level: 'Expert', context: 'Live payment rails, eSewa sandbox integration, and settlement flows' },
      { name: 'Financial Reconciliation', level: 'Expert', context: 'Reconciliation tracking and operational reporting with accounts teams' },
      { name: 'Remittance & Cross-Border Ops', level: 'Advanced', context: 'Licensed money-transfer operator workflows and partner onboarding' },
      { name: 'Limits, Compliance & Risk Awareness', level: 'Advanced', context: 'Transaction limit & compliance rule verification and data security' },
      { name: 'Idempotency, Retries & Failure Analysis', level: 'Expert', context: 'Idempotency & retry logic validation and transaction failure RCA' }
    ]
  },
  {
    category: 'AI & Automation',
    skills: [
      { name: 'AI-Driven Process Automation', level: 'Advanced', context: 'Identifying manual operational workflows and coordinating engineering rollout' },
      { name: 'AI/LLM Response Evaluation', level: 'Advanced', context: 'Structured side-by-side (SxS) evaluations across multi-turn prompts' },
      { name: 'Rubric-Based Quality Assessment', level: 'Expert', context: 'Evaluating accuracy, completeness, instruction adherence, clarity, and safety' }
    ]
  },
  {
    category: 'APIs & Integration',
    skills: [
      { name: 'RESTful APIs', level: 'Expert', context: 'Stateless service endpoints, request/response contracts, and validation' },
      { name: 'Postman & API Testing', level: 'Expert', context: 'API testing & validation across internal and partner endpoints' },
      { name: 'API Log Analysis', level: 'Advanced', context: 'End-to-end diagnostics across gateway, payment services, and partners' },
      { name: 'Payment Partner Integration Support', level: 'Advanced', context: 'Onboarding new payment services, vendors, and wallet sandboxes' }
    ]
  },
  {
    category: 'Microservices & Architecture',
    skills: [
      { name: 'API Gateway (Reactive)', level: 'Advanced', context: 'Spring Cloud Gateway routing and JWT-based request validation' },
      { name: 'Service Discovery (Eureka)', level: 'Advanced', context: 'Dynamic registration and discovery across payment microservices' },
      { name: 'Microservices Communication', level: 'Advanced', context: 'Scalable inter-service workflows and containerized orchestration' },
      { name: 'Resilience4j', level: 'Advanced', context: 'Circuit breaker fault tolerance for resilient payment services' }
    ]
  },
  {
    category: 'Languages',
    skills: [
      { name: 'Java', level: 'Advanced', context: 'Core language for Spring Boot microservices and backend systems' },
      { name: 'Python', level: 'Intermediate', context: 'Operational automation scripting and data diagnostics' },
      { name: 'HTML & CSS', level: 'Intermediate', context: 'Web markup, UI/UX enhancement collaboration, and styling' }
    ]
  },
  {
    category: 'Frameworks',
    skills: [
      { name: 'Spring Boot', level: 'Advanced', context: 'Layered Controller–Service–Repository APIs and microservices' },
      { name: 'Hibernate', level: 'Advanced', context: 'Object-relational mapping and CRUD persistence workflows' },
      { name: 'JPA', level: 'Advanced', context: 'Entity modeling and repository abstractions for SQL databases' }
    ]
  },
  {
    category: 'Database',
    skills: [
      { name: 'MySQL', level: 'Advanced', context: 'Relational queries, ledger checks, and production data validation' },
      { name: 'PostgreSQL', level: 'Advanced', context: 'Containerized transactional storage for payment microservices' },
      { name: 'SQL Queries & Data Validation', level: 'Expert', context: 'Transaction data validation, audit queries, and reconciliation checks' }
    ]
  },
  {
    category: 'Tools & IDEs',
    skills: [
      { name: 'IntelliJ IDEA, Eclipse & STS', level: 'Advanced', context: 'Java development across IntelliJ IDEA, Eclipse, and Spring Tools Suite' },
      { name: 'Git, GitHub & Maven', level: 'Advanced', context: 'Source control, repository workflows, and Maven build management' },
      { name: 'Slack, Docker & Ubuntu 22.04 LTS', level: 'Advanced', context: 'Incident collaboration, containerization, and Linux server ops' }
    ]
  }
];

export const educationData: EducationItem[] = [
  {
    degree: 'Bachelor in Computer Application',
    institution: 'Crimson College of Technology',
    period: '2017 – 2022',
    details: 'Comprehensive study of computer software, systems architecture, data structures & algorithms, database systems, and networking.'
  },
  {
    degree: 'Science (Computer)',
    institution: 'New Horizon College',
    period: '2015 – 2016',
    details: 'Foundation in physics, mathematics, and introductory computing & logic.'
  }
];
