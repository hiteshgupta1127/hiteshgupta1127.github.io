// Placeholder content from the V3.2 Figma designs. Replace with your own words.

export const about = {
  headline: "Backend engineer.",
  intro:
    "I'm Hitesh, a backend engineer who designs and builds distributed backend systems. Most of my work is in Java and Spring Boot on AWS: payments, data pipelines and, lately, LLM-powered products built on model APIs.",
  quote:
    "I care about boring reliability: idempotent APIs, clear runbooks and dashboards that tell the truth.",
} as const;

/** The Stack section on About; the résumé groups skills differently. */
export const aboutStack = [
  { label: "Languages", value: "Java, Python, SQL, TypeScript" },
  { label: "Frameworks", value: "Spring Boot, FastAPI, JUnit" },
  { label: "Cloud & data", value: "AWS (ECS, Lambda, SQS), Kafka, Postgres, Redis" },
  { label: "AI", value: "Claude / OpenAI APIs, RAG, pgvector, evals" },
] as const;

/** The Now section on About: one line each, shorter than the Now page. */
export const aboutNow = [
  { label: "Building", value: "An LLM eval harness for internal tools" },
  { label: "Reading", value: "Designing Data-Intensive Applications (again)" },
  { label: "Learning", value: "Rust, slowly" },
] as const;
