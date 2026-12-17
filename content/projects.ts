import type { Code } from "@/components/ui/code-block";

export type DiagramNode = { name: string; detail: string };

/** One row of a diagram: nodes read left to right (top to bottom on phones). */
export type DiagramFlow = {
  label: string;
  /** Each step is one node, or a group of nodes that share the previous step. */
  steps: readonly (DiagramNode | readonly DiagramNode[])[];
};

export type Diagram = { title: string; caption: string; flows: readonly DiagramFlow[] };

export type Project = {
  slug: string;
  name: string;
  year: number;
  tagline: string;
  summary: string;
  stack: readonly string[];
  /** Shorter summary and stack for the home page on phones. */
  teaser?: { summary: string; stack: readonly string[] };
  highlight: string;
  /** Grid layout: the one number shown on the home page card and in "Measured results". */
  headline?: { value: string; label: string };
  repo: string;
  overview: readonly { label: string; value: string }[];
  problem: string;
  approach: string;
  code?: Code;
  diagrams: readonly Diagram[];
  results: readonly { value: string; label: string }[];
};

export const projects: readonly Project[] = [
  {
    slug: "incident-ops",
    name: "IncidentOps",
    year: 2026,
    tagline: "An on-call agent that can't act alone.",
    summary:
      "An AI agent that investigates Kubernetes incidents and proposes one fix. A server-side gate refuses to run it until a human signs off.",
    teaser: { summary: "An AI on-call agent for Kubernetes with a human approval gate.", stack: ["Java", "Python", "Kubernetes"] },
    headline: { value: "21/21", label: "scenarios ended correctly" },
    stack: ["Java 21", "Spring Boot", "Python", "Kubernetes", "MCP"],
    highlight: "21/21 correct",
    repo: "https://github.com/hiteshgupta1127/incident-ops",
    overview: [
      { label: "Role", value: "Author" },
      { label: "Stack", value: "Java 21, Spring Boot, Python, Kubernetes, Prometheus, MCP" },
      { label: "Timeline", value: "—" },
      { label: "Impact", value: "Right fix in 21 of 21 evaluation runs" },
    ],
    problem:
      "On-call engineers spend most of an incident gathering evidence: which pods are failing, what the logs say, what changed. An LLM with cluster access can do that quickly, but one that can also act can act wrongly, on bad evidence or because an incident description told it to. A prompt saying “ask before changing anything” is a request, not a control.",
    approach:
      "The agent investigates and code executes. The model is only ever offered read tools, and it can propose one of three fixed actions: rollback, restart or scale. A human approves a specific fix by signing it with their own Ed25519 key, and the MCP server checks that signature on every write: this incident, this action, exactly these parameters, used once. If it can't reach incident-service, the answer is no. A separate verifier checks the result and escalates when the fix didn't work.",
    diagrams: [
      {
        title: "System",
        caption: "The model only sees read tools. Anything that changes the cluster goes through the approval gate.",
        flows: [
          {
            label: "Detect",
            steps: [
              { name: "Shop services", detail: "Spring Boot + Postgres" },
              { name: "Prometheus", detail: "7 alert rules" },
              { name: "alert-handler", detail: "Alertmanager webhook" },
              { name: "incident-service", detail: "incidents, timeline" },
            ],
          },
          {
            label: "Investigate",
            steps: [
              { name: "agent-runtime", detail: "polls open incidents" },
              [
                { name: "mcp-server", detail: "5 READ tools" },
                { name: "LLM", detail: "OpenAI or mock" },
              ],
              { name: "Diagnosis", detail: "one of 3 actions" },
            ],
          },
          {
            label: "Act",
            steps: [
              { name: "Human", detail: "signs the approval" },
              { name: "mcp-server", detail: "approval gate" },
              { name: "Kubernetes", detail: "patch deployment" },
              { name: "Verifier", detail: "pods and probes" },
            ],
          },
        ],
      },
      {
        title: "Approval gate",
        caption: "Every write is checked from scratch. Nothing in the cluster holds a private key, so nothing in it can approve.",
        flows: [
          {
            label: "Checked on every WRITE call",
            steps: [
              { name: "Signature", detail: "registered approver" },
              { name: "Exact match", detail: "incident, action, params" },
              { name: "Target", detail: "on the allowlist" },
              { name: "One use", detail: "incident REMEDIATING" },
            ],
          },
          {
            label: "If all four pass",
            steps: [
              { name: "Execute", detail: "one write at a time" },
              { name: "Audit", detail: "logged on the timeline" },
            ],
          },
        ],
      },
      {
        title: "Incident lifecycle",
        caption: "Escalated and failed are reachable from any state that isn't final. Database incidents never get an automatic fix.",
        flows: [
          {
            label: "Decide",
            steps: [
              { name: "OPEN", detail: "alert or failed order" },
              { name: "INVESTIGATING", detail: "READ tools" },
              { name: "DIAGNOSED", detail: "one proposed fix" },
              { name: "AWAITING", detail: "human approval" },
            ],
          },
          {
            label: "Act",
            steps: [
              { name: "REMEDIATING", detail: "gate passed" },
              { name: "VERIFYING", detail: "5 timed probes" },
              { name: "RESOLVED", detail: "median 39 s" },
            ],
          },
          {
            label: "Otherwise",
            steps: [
              { name: "REJECTED", detail: "human said no" },
              { name: "ESCALATED", detail: "fix didn't work" },
              { name: "FAILED", detail: "investigation error" },
            ],
          },
        ],
      },
    ],
    results: [
      { value: "21/21", label: "Runs ended in the right state" },
      { value: "14 s", label: "Median time to diagnosis" },
      { value: "28/28", label: "Approval-gate checks passed" },
    ],
  },
  {
    slug: "nanocache",
    name: "NanoCache",
    year: 2026,
    tagline: "A sharded in-memory cache in Java.",
    summary: "A key-value cache with per-segment locking, O(1) LRU eviction and TTL expiry, served over TCP on virtual threads.",
    teaser: { summary: "A sharded in-memory cache with LRU eviction and TTL.", stack: ["Java 21", "StampedLock"] },
    headline: { value: "O(1)", label: "get, put and eviction" },
    stack: ["Java 21", "StampedLock", "Virtual threads"],
    highlight: "16 segments",
    repo: "https://github.com/hiteshgupta1127/nanocache",
    overview: [
      { label: "Role", value: "Author" },
      { label: "Stack", value: "Java 21, StampedLock, virtual threads, JUnit 5" },
      { label: "Timeline", value: "—" },
      { label: "Impact", value: "Keys in different segments never contend" },
    ],
    problem:
      "A cache behind one lock turns every core into a queue. I wanted to see how far splitting the lock goes, and to be honest about where a read lock isn't enough.",
    approach:
      "Keys are hashed to one of 16 independent segments, each with its own HashMap, LRU list and StampedLock. A get has to move the key to the head of the LRU list, so it takes the write lock; the optimistic read is only safe for size(), which doesn't mutate anything. Expired entries are removed lazily on the next get. A small TCP server hands each client connection to a virtual thread.",
    code: {
      wide: `public Optional<V> get(K key) {
    // A get reorders the LRU list, so it needs the write lock.
    long stamp = lock.writeLock();
    try {
        CacheEntry<V> entry = map.get(key);
        if (entry == null || entry.isExpired()) {
            if (entry != null) {
                map.remove(key);
                policy.onRemove(key);
            }
            return Optional.empty();
        }
        policy.onAccess(key);
        return Optional.of(entry.value());
    } finally {
        lock.unlockWrite(stamp);
    }
}`,
      narrow: `public Optional<V> get(K key) {
    // A get reorders the LRU
    // list: write lock.
    long stamp = lock.writeLock();
    try {
        CacheEntry<V> entry =
            map.get(key);
        if (entry == null
            || entry.isExpired()) {
            if (entry != null) {
                map.remove(key);
                policy.onRemove(key);
            }
            return Optional.empty();
        }
        policy.onAccess(key);
        return Optional.of(
            entry.value());
    } finally {
        lock.unlockWrite(stamp);
    }
}`,
    },
    diagrams: [
      {
        title: "Request path",
        caption: "A key always lands in the same segment, so two keys in different segments never wait on each other.",
        flows: [
          {
            label: "PUT and GET",
            steps: [
              { name: "Client", detail: "TCP, line protocol" },
              { name: "Server", detail: "virtual thread each" },
              { name: "Router", detail: "spread hash, mask" },
              { name: "Segment", detail: "StampedLock + HashMap" },
              [
                { name: "LRU list", detail: "O(1) eviction" },
                { name: "TTL", detail: "checked on get" },
              ],
            ],
          },
        ],
      },
    ],
    results: [
      { value: "16", label: "Independent lock segments" },
      { value: "O(1)", label: "Get, put and eviction" },
      { value: "8", label: "JUnit 5 tests, incl. concurrency" },
    ],
  },
];

export const featuredProjects = projects;

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
