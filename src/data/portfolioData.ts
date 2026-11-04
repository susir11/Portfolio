import { ExperienceItem, ProjectItem, RcaCase, SkillCategory, EducationItem } from '../types/portfolio';

export const personalInfo = {
  name: 'Susir Paudel',
  title: 'Operations Officer | Digital Payments & Service Support',
  subtitle: 'IT Operations professional specializing in high-availability FinTech payment systems, Spring Boot microservices, Grafana observability, and production reliability.',
  location: 'Kathmandu, Nepal',
  phone: '+977-9867016943',
  email: 'susir.poudel91@gmail.com',
  secondaryEmail: 'susir.codes@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/susir11',
  github: 'https://github.com/susir11',
  resumePdfUrl: '/assets/aistudio/Resume_-_Susir_Paudel_10d99144.pdf',
  summary: `IT Operations professional with nearly 2 years supporting live fintech payment systems, including production support, incident and root-cause analysis at a licensed money-transfer operator. Coordinates directly with engineering team, business, vendors, and compliance team to onboard new payment services, feature enhancement, verify transaction limits and rule enforcement, and keep production systems within SLA. Comfortable working with APIs, logs, and dashboards to diagnose payment and service issues end to end.`,
};

export const keyMetrics = [
  { value: '99.9%', label: 'SLA Uptime Maintained', subtext: 'Target compliance in Grafana' },
  { value: '< 150ms', label: 'P99 Gateway Latency', subtext: 'High-throughput payment rails' },
  { value: '2+ Years', label: 'FinTech Production Ops', subtext: 'Live money-transfer operator' },
  { value: '100%', label: 'Audit & Reconciliation', subtext: 'Zero unhandled discrepancy' },
];

export const experienceData: ExperienceItem[] = [
  {
    id: 'isend-money-transfer',
    role: 'Senior IT and Operations Officer',
    company: 'iSend Money Transfer',
    location: 'Kathmandu, Nepal',
    period: 'Jan 2026 – Present',
    tagline: 'Fintech Solutions, Internal Transfer & Remittance Infrastructure',
    highlights: [
      'Provide tier-1 and tier-2 production support for live digital payment systems, monitoring transaction processing in Grafana and maintaining 99.9% uptime against SLA targets.',
      'Lead root cause analysis on transaction failures alongside engineering to close out backend defects, and support UAT for new features by tracking defects and monitoring stability after each release.',
      'Work with compliance to assess process-level risk and confirm secure handling of financial data, and support the accounts team on reconciliation tracking and operational reporting.',
      'Support onboarding and integration of new payment services and partners, contribute to system/feature enhancement planning and UI/UX input, and act as the operational point of contact between IT, vendors, and business teams during incidents, releases, and rollouts.'
    ],
    skills: ['Grafana', 'Production Support (L1/L2)', 'Root Cause Analysis', 'SLA Management', 'UAT Testing', 'Financial Reconciliation', 'Vendor Coordination'],
    playbook: {
      monitoringTools: ['Grafana Live Dashboards', 'Prometheus Metrics', 'Payment API Logs', 'Postman Automated Monitors'],
      incidentProtocol: 'Sev-1/Sev-2 incident triage, engineer paging, automated corridor failover, partner notification, and post-incident RCA report publication within 24 hours.',
      complianceScope: 'Anti-Money Laundering (AML) transaction limit validations, idempotency enforcement, and PCI-aligned data isolation.'
    }
  },
  {
    id: 'paaspay',
    role: 'Operations Executive',
    company: 'PaaSPay (Fintech Solutions)',
    location: 'Kathmandu, Nepal',
    period: 'Nov 2024 – Jan 2026',
    tagline: 'Day-to-day operations and merchant settlement for digital payment infrastructure',
    highlights: [
      'Supported day-to-day operations of a live fintech payment platform running on Ubuntu 22.04 LTS servers.',
      'Assisted with financial reconciliation and merchant support queries, ensuring transaction logs accurately matched settlement payouts.',
      'Investigated production issues, assessed operational risk, and reported findings to stakeholders, coordinating with cross-functional teams to keep daily workflows on track.'
    ],
    skills: ['Ubuntu 22.04 LTS', 'Financial Reconciliation', 'Merchant Support', 'Risk Assessment', 'System Logs', 'Workflow Coordination'],
    playbook: {
      monitoringTools: ['Linux Server Syslogs', 'MySQL Replication Status', 'Merchant Settlement Ledgers'],
      incidentProtocol: 'Merchant query triage, ledger dispute verification, and coordination with payment network providers.',
      complianceScope: 'Daily 3-way reconciliation between bank gateway response, PaaSPay internal ledger, and merchant batch reports.'
    }
  },
  {
    id: 'broadway-infosys',
    role: 'Java Trainee',
    company: 'Broadway Infosys',
    location: 'Kathmandu, Nepal',
    period: 'Apr 2024 – Jun 2024',
    tagline: 'Full-stack Java & Enterprise Application Architecture',
    highlights: [
      'Built REST APIs and CRUD operations using Spring Boot and Hibernate with layered architecture (Controller–Service–Repository).',
      'Applied object-oriented programming (OOP) principles and design patterns across real-world sample projects.',
      'Used IntelliJ IDEA, Eclipse, and Maven for clean development, dependency management, and build automation.'
    ],
    skills: ['Java', 'Spring Boot', 'Hibernate', 'JPA', 'RESTful APIs', 'Layered Architecture', 'Maven', 'IntelliJ IDEA'],
    playbook: {
      monitoringTools: ['Spring Boot Actuator', 'Postman API Testing', 'Maven Build Lifecycle'],
      incidentProtocol: 'Unit testing with JUnit, controller exception handling with @ControllerAdvice.',
      complianceScope: 'Stateless REST design, password hashing, and input validation schemas.'
    }
  }
];

export const projectsData: ProjectItem[] = [
  {
    id: 'ripple-paygate',
    title: 'Microservices-Based Payment System',
    tagline: 'ripple-paygate · Containerized Fault-Tolerant Payment Architecture',
    description: 'A robust, containerized microservices platform built for high-throughput, fault-tolerant transaction processing with dynamic service discovery, reactive routing, and automated circuit breaking.',
    technologies: [
      'Java',
      'Spring Boot',
      'Spring Cloud Gateway (Reactive)',
      'Netflix Eureka',
      'Spring Security (JWT)',
      'Resilience4j',
      'PostgreSQL',
      'Docker'
    ],
    highlights: [
      'Built a containerized microservices architecture for scalable transaction processing, using Eureka for dynamic service discovery and registration.',
      'Implemented a reactive API Gateway using Spring Cloud Gateway with custom JWT authentication filters, rate limiting, and request validation.',
      'Added fault tolerance to the payment service using the Resilience4j circuit breaker and retry pattern, preventing cascading failures during upstream outages.',
      'Designed the complete end-to-end processing pipeline: Client → API Gateway (JWT validation) → Payment Service → PostgreSQL transactional ledger.'
    ],
    metrics: [
      { label: 'Architecture', value: 'Microservices' },
      { label: 'Fault Tolerance', value: 'Resilience4j' },
      { label: 'Discovery', value: 'Eureka' },
      { label: 'Database', value: 'PostgreSQL ACID' }
    ],
    architectureSteps: [
      {
        step: 1,
        title: 'Client Payment Request',
        description: 'Mobile/Web client initiates payment with idempotency key and signed payload.',
        tech: 'HTTPS / JSON / Bearer JWT',
        badge: 'Ingress'
      },
      {
        step: 2,
        title: 'Reactive API Gateway',
        description: 'Spring Cloud Gateway validates JWT tokens, enforces rate limits, and routes requests dynamically.',
        tech: 'Spring Cloud Gateway (WebFlux)',
        badge: 'Edge Router'
      },
      {
        step: 3,
        title: 'Netflix Eureka Registry',
        description: 'Maintains live heartbeats and provides client-side load balancing across healthy payment instances.',
        tech: 'Eureka Service Discovery',
        badge: 'Registry'
      },
      {
        step: 4,
        title: 'Payment Core Service & Circuit Breaker',
        description: 'Processes transaction rules. Resilience4j trips to OPEN if failure threshold exceeds 50%, triggering safe fallback.',
        tech: 'Spring Boot + Resilience4j',
        badge: 'Core Engine'
      },
      {
        step: 5,
        title: 'Transactional Database',
        description: 'Guarantees ACID transaction recording, balance updates, and double-entry ledger persistence.',
        tech: 'PostgreSQL + Docker Container',
        badge: 'Persistence'
      }
    ],
    githubUrl: 'https://github.com/susir11',
    demoNote: 'Containerized with Docker Compose for local zero-dependency orchestration.'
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
    category: 'Fintech & Digital Payments',
    skills: [
      { name: 'Digital Payment Processing', level: 'Expert', context: 'High-availability corridors, payment gateways, and settlement' },
      { name: 'Financial Reconciliation', level: 'Expert', context: '3-way ledger balancing (Merchant, Gateway, Partner Bank)' },
      { name: 'Remittance & Cross-Border Ops', level: 'Advanced', context: 'Licensed money-transfer operations and FX verification' },
      { name: 'Transaction Limits & Compliance', level: 'Advanced', context: 'Rule enforcement, risk tiering, and AML guidelines' },
      { name: 'Idempotency & Retry Logic', level: 'Advanced', context: 'Preventing double-charges and duplicate transaction execution' },
      { name: 'Transaction Failure Analysis (RCA)', level: 'Expert', context: 'End-to-end log diagnostics and defect closing with engineering' }
    ]
  },
  {
    category: 'IT Operations & Observability',
    skills: [
      { name: 'Production Support (L1 / L2)', level: 'Expert', context: 'Live production triage, runbooks, and shift handovers' },
      { name: 'System Monitoring (Grafana)', level: 'Advanced', context: 'Real-time dashboards, SLA alerts, and TPS monitoring' },
      { name: 'Incident & SLA Management', level: 'Expert', context: 'Maintaining 99.9% uptime against strict enterprise SLAs' },
      { name: 'UAT & Release Support', level: 'Advanced', context: 'Defect tracking, post-release stability, and rollback plans' },
      { name: 'API Log Diagnostics', level: 'Advanced', context: 'Correlating trace IDs across distributed payment microservices' }
    ]
  },
  {
    category: 'Architecture & Microservices',
    skills: [
      { name: 'Spring Cloud Gateway (Reactive)', level: 'Advanced', context: 'Non-blocking routing, JWT auth filters, and rate limiting' },
      { name: 'Service Discovery (Eureka)', level: 'Advanced', context: 'Dynamic registration, health checks, and load balancing' },
      { name: 'Resilience4j Circuit Breaker', level: 'Advanced', context: 'Fault tolerance, fallback executors, and bulkhead isolation' },
      { name: 'RESTful API Architecture', level: 'Expert', context: 'Stateless endpoints, standard HTTP verbs, and error payloads' }
    ]
  },
  {
    category: 'Backend & Databases',
    skills: [
      { name: 'Java & Spring Boot', level: 'Advanced', context: 'Enterprise backend, Dependency Injection, and Spring Data' },
      { name: 'Hibernate & JPA', level: 'Advanced', context: 'Object-relational mapping, transaction management' },
      { name: 'PostgreSQL & MySQL', level: 'Advanced', context: 'ACID guarantees, indexing, and transactional data validation' },
      { name: 'Python', level: 'Intermediate', context: 'Scripting, log parsers, and operational automation' }
    ]
  },
  {
    category: 'Tools & Infrastructure',
    skills: [
      { name: 'Ubuntu 22.04 LTS & Linux', level: 'Advanced', context: 'Server operations, service management, and cron jobs' },
      { name: 'Docker & Containers', level: 'Intermediate', context: 'Containerized deployments and local multi-service orchestration' },
      { name: 'Postman & API Testing', level: 'Expert', context: 'Automated test collections, webhook simulations, and mocks' },
      { name: 'Git & GitHub', level: 'Advanced', context: 'Branching, PRs, version control, and collaborative development' },
      { name: 'Maven & IntelliJ IDEA', level: 'Advanced', context: 'Enterprise build pipelines, dependencies, and debugging' }
    ]
  }
];

export const educationData: EducationItem[] = [
  {
    degree: 'Bachelor in Computer Application (BCA)',
    institution: 'Crimson College of Technology',
    period: '2017 – 2022',
    details: 'Comprehensive study of computer software, systems architecture, data structures & algorithms, database systems, and networking.'
  },
  {
    degree: 'Science (Computer Science)',
    institution: 'New Horizon College',
    period: '2015 – 2016',
    details: 'Foundation in physics, mathematics, and introductory computing & logic.'
  }
];
