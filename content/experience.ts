/** Resume content. The Resume page and the About page's experience list both read from here. */

export const resumeUpdated = "Nov 2026";

/** Search and social snippet; kept under ~155 characters. */
export const summaryShort =
  "Software engineer with 4 years building distributed systems in Java, Spring Boot and Python on AWS, owning payments and billing for 1.2M+ subscriptions.";

export const summary =
  "Software engineer with 4 years building and running scalable distributed systems in Java, Spring Boot and Python on AWS, for a platform serving 1.6M users and 2.5M+ devices at 2K requests/sec. I own payments and subscription billing for 1.2M+ subscriptions, design for correctness under failure (idempotency, retries, reconciliation), run services on Kubernetes, lead a backend team, and build AI agents whose actions a human approves and the system verifies.";

export const jobs = [
  {
    role: "Software Engineer II",
    company: "ConsultAdd Inc",
    period: "Jul 2022 — Now",
    scope: "Backend and platform engineering for a US consumer IoT and subscription platform (client delivery). Pune, India.",
    highlights: [
      "Own payments and subscription billing for 1.2M+ subscriptions: plan changes, provider webhooks, and a reconciliation pipeline that catches drift between the payment provider and our records before it becomes an incorrect charge.",
      "Designed and run 50+ REST API endpoints in Java (Spring Boot) and Python on AWS, serving 1.6M users and 2.5M+ devices at 2K requests/sec and 200ms average latency.",
      "Cut latency 65% (730ms to 200ms at 2K req/sec) on the highest-traffic service with a Redis caching layer and asynchronous processing, and improved DynamoDB read performance 60% across 1.2M+ records by remodelling access patterns around secondary indexes.",
      "Made a high-volume endpoint idempotent with a DynamoDB conditional-write lock, so concurrent requests and client retries no longer process the same record twice. Duplicates dropped to zero.",
      "Designed a fault-tolerant retry pipeline on Step Functions for third-party carrier integrations: exponential backoff over a 3-hour window and dead-letter handling, delivered within a week of the design proposal.",
      "Built the ingestion path for device telemetry (check-in files, daily reports, GPS and battery data) into DynamoDB, routing malformed payloads to a diagnostic queue instead of dropping them.",
      "Secured services with JWT, role-based access control, Cognito and least-privilege IAM, and fixed a cross-tenant data isolation defect in OpenSearch queries by enforcing the tenant filter in one shared query layer.",
      "Built a plant-species identification feature on Amazon Bedrock: an agentic workflow with MCP tools that returns ranked alternatives when model confidence is low.",
      "Manage infrastructure for 5+ microservices as code with AWS CDK and CloudFormation, and run services on Amazon EKS with Helm. A proof of concept showed a planned migration would recreate live resources, so the team moved to blue/green deployments.",
      "Lead one of two backend teams formed in an organisational split: set priorities, coordinate releases, review code and mentor 2 engineers. Audited test gaps into 28 tracked tickets.",
    ],
  },
  {
    role: "Software Engineering Intern",
    /** Shorter title for the resume, where the role shares a line with the dates. */
    resumeRole: "Intern",
    company: "ConsultAdd Inc",
    period: "Jan 2022 — Jun 2022",
    scope: "Front end and supporting APIs.",
    highlights: [
      "Built a React and TypeScript internal dashboard with reusable components and Redux, showing real-time data from REST APIs, with supporting APIs in Java.",
    ],
  },
] as const;

export const projects = [
  {
    role: "IncidentOps",
    company: "AI on-call agent for Kubernetes",
    period: "Personal",
    scope: "Java 21, Spring Boot, Python, Kubernetes, Prometheus, MCP.",
    href: "https://github.com/hiteshgupta1127/incident-ops",
    highlights: [
      "An agent that investigates production failures on its own but can't change anything until a human signs off. It reads live cluster evidence (pods, logs, events, metrics) through an MCP server, names the root cause and proposes one fix.",
      "Correct outcome and fix in 21/21 evaluation runs across 7 failure types, and correct root cause in 20/21. Median 14 s from incident to diagnosis and 39 s to resolution.",
      "Refused 28/28 attempts to bypass the approval gate, including forged and reused signatures, self-approval, swapped parameters and replays. Writes need an Ed25519-signed approval, exact parameters, a service allowlist and one-time use.",
      "Chaos testing found 2 real bugs in the services, including a timeout that could charge a customer for a failed order.",
    ],
  },
  {
    role: "NanoCache",
    company: "Concurrent in-memory cache",
    period: "Personal",
    scope: "Java 21, virtual threads, JUnit 5.",
    href: "https://github.com/hiteshgupta1127/nanocache",
    highlights: [
      "A key-value cache built to explore concurrency primitives: sharded per-segment StampedLock locking so keys in different segments don't contend, O(1) LRU eviction and TTL expiry.",
      "Served over a TCP command protocol (PUT and GET), with each client connection on a Java 21 virtual thread. Multi-threaded JUnit 5 tests cover high concurrency, concurrent expiry and data integrity.",
    ],
  },
] as const;

export const skills = [
  { label: "Languages", value: "Java (8–21), Python, TypeScript, Node.js, SQL" },
  { label: "Backend", value: "Spring Boot, Spring Security, Hibernate/JPA, REST, GraphQL, OpenAPI, microservices, event-driven design, Kafka (working knowledge)" },
  { label: "Reliability", value: "Idempotency, retries with backoff, dead-letter queues, circuit breakers, rate limiting, concurrency and multithreading" },
  { label: "Cloud", value: "AWS Lambda, API Gateway, EKS, S3, SQS, SNS, Step Functions, EventBridge, CloudWatch" },
  { label: "Data", value: "DynamoDB, PostgreSQL, MongoDB, Redis, OpenSearch (Elasticsearch-compatible)" },
  { label: "DevOps", value: "Docker, Kubernetes, Helm, AWS CDK, CloudFormation, Terraform, GitHub Actions, CI/CD, Maven, Linux" },
  { label: "Observability", value: "CloudWatch, Prometheus, Grafana, Loki, alerting, incident response" },
  { label: "Security", value: "JWT, OAuth 2.0, Cognito, RBAC, IAM least privilege, tenant isolation" },
  { label: "Engineering", value: "System design, data structures and algorithms, design patterns (GoF), OOP, Agile/Scrum, JUnit, Mockito, code review" },
  { label: "AI", value: "Amazon Bedrock, MCP, agentic workflows, LLM evaluation, Claude Code" },
  { label: "Payments", value: "Stripe subscriptions, webhooks, idempotency keys, reconciliation, 3D Secure" },
  { label: "Front end", value: "React, Redux, TypeScript" },
] as const;

export const education = [
  {
    label: "2018 — 2022",
    value: "B.Tech, Computer Science (Cloud Technology)",
    meta: "Medicaps University",
    metaDetail: "CGPA 8.9 / 10",
  },
  {
    label: "Apr 2024",
    value: "AWS Certified Developer – Associate",
    meta: "Verify",
    href: "https://www.credly.com/badges/91c43770-7342-4c67-b458-9a6d1915415c",
  },
] as const;
