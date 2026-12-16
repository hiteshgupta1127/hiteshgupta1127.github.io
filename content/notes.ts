// Placeholder content from the V3.2 Figma designs. Replace with real notes.

import type { Code, CodeLanguage } from "@/components/ui/code-block";

/** Topic chips on the Notes page, in order. */
export const noteTopics = ["Kafka", "Spring", "Postgres", "LLM", "AWS", "Java"] as const;

export type NoteBlock =
  | { type: "paragraph"; text: string }
  /** Numbered section title in a long note; listed under "On this page". */
  | { type: "heading"; text: string }
  /** Smaller title; short notes use it for every heading. `toc` is its label under "On this page". */
  | { type: "subheading"; text: string; toc?: string }
  | { type: "quote"; text: string }
  | { type: "code"; code: Code; language?: CodeLanguage }
  | { type: "table"; columns: readonly string[]; rows: readonly (readonly string[])[] }
  | { type: "tip"; text: string };

/** A long note's place in a larger set of docs, shown as the left sidebar. */
export type Library = {
  name: string;
  groups: readonly {
    title: string;
    /** Collapsed groups show only their title and how many items they hold. */
    collapsed?: boolean;
    items: readonly {
      number?: number;
      title: string;
      chapters?: readonly { title: string; slug?: string }[];
    }[];
  }[];
};

export type Note = {
  slug: string;
  title: string;
  topic: string;
  /** ISO date, e.g. "2026-11-09". */
  date: string;
  readingMinutes: number;
  summary: string;
  /** Shorter line for search results, when the summary is too long for one line. */
  resultSummary?: string;
  /** Pinned notes, in this order (1 first). */
  pinned?: number;
  body: readonly NoteBlock[];
  /** Long notes only: sidebar, previous and next chapters. */
  library?: {
    library: Library;
    back: { href: string; label: string };
    /** Neighbouring chapters; without a slug they show as plain text until written. */
    previous?: { title: string; slug?: string };
    next?: { title: string; slug?: string };
  };
  /** Slugs for "Related"; defaults to the newest other notes. */
  related?: readonly string[];
};

const javaLibrary: Library = {
  name: "Java",
  groups: [
    {
      title: "Core reference",
      collapsed: true,
      items: [{ title: "Language" }, { title: "Collections" }, { title: "Concurrency" }],
    },
    {
      title: "Stages",
      items: [
        { number: 3, title: "Standard Library and Modern Java" },
        { number: 4, title: "JVM Internals and Performance" },
        { number: 5, title: "Professional Tooling" },
        { number: 6, title: "Data Structures, Algorithms, and Design Patterns" },
        { number: 7, title: "Databases and Persistence" },
        { number: 8, title: "Web and Backend Development" },
        {
          number: 9,
          title: "Architecture, DevOps and Distributed Systems",
          chapters: [
            { title: "Overview" },
            { title: "1 Architecture" },
            { title: "2 Microservice Patterns" },
            { title: "3 Messaging", slug: "java-messaging" },
            { title: "4 Docker and Kubernetes" },
            { title: "5 CI CD and Cloud" },
          ],
        },
      ],
    },
  ],
};

const unsorted: readonly Note[] = [
  {
    slug: "kafka-consumer-lag",
    title: "Kafka consumer lag isn't a latency metric",
    topic: "Kafka",
    date: "2026-11-18",
    readingMinutes: 2,
    summary: "Lag counts messages, not seconds.",
    body: [{ type: "paragraph", text: "Lag counts messages, not seconds." }],
  },
  {
    slug: "spring-retry-ran-nine-times",
    title: "Why my Spring retry ran 9 times, not 3",
    topic: "Spring",
    date: "2026-11-09",
    readingMinutes: 3,
    summary: "Two layers of retry multiply each other.",
    related: ["kafka-consumer-lag", "lambda-cold-starts-connection-pools"],
    body: [
      {
        type: "paragraph",
        text: "I set three attempts on a payment call. The logs showed nine requests reaching the provider.",
      },
      { type: "subheading", text: "Two layers were retrying" },
      {
        type: "paragraph",
        text: "The HTTP client retried three times, and the service method around it retried three times too. The attempts multiplied.",
      },
      {
        type: "code",
        code: `// outer layer
@Retryable(maxAttempts = 3)
Receipt charge(Order order) {
    // client also retries 3x
    return client.post(order);
}`,
      },
      { type: "quote", text: "Retry in one layer, and give it a budget." },
      { type: "subheading", text: "The fix" },
      {
        type: "paragraph",
        text: "I turned off retries in the client and kept them in the service, with backoff and an idempotency key.",
      },
    ],
  },
  {
    slug: "pgvector-hnsw-memory",
    title: "pgvector: HNSW needs more memory than you think",
    topic: "Postgres",
    date: "2026-10-30",
    readingMinutes: 2,
    summary: "Size the index before you build it.",
    body: [{ type: "paragraph", text: "Size the index before you build it." }],
  },
  {
    slug: "prompt-caching-llm-bill",
    title: "Prompt caching cut our LLM bill by half",
    topic: "LLM",
    date: "2026-10-21",
    readingMinutes: 2,
    summary: "Put the stable part of the prompt first.",
    body: [{ type: "paragraph", text: "Put the stable part of the prompt first." }],
  },
  {
    slug: "lambda-cold-starts-connection-pools",
    title: "Lambda cold starts and connection pools",
    topic: "AWS",
    date: "2026-10-12",
    readingMinutes: 2,
    summary: "Open connections outside the handler.",
    body: [{ type: "paragraph", text: "Open connections outside the handler." }],
  },
  {
    slug: "retry-budgets",
    title: "Retry budgets",
    topic: "Spring",
    date: "2026-09-14",
    readingMinutes: 5,
    summary: "Stop retries from turning a slow service into an outage.",
    resultSummary: "Cap retries so a slow service can recover.",
    pinned: 2,
    body: [{ type: "paragraph", text: "Stop retries from turning a slow service into an outage." }],
  },
  {
    slug: "designing-retries-for-llm-apis",
    title: "Designing retries for LLM APIs",
    topic: "LLM",
    date: "2026-08-02",
    readingMinutes: 3,
    summary: "Back off on rate limits and keep requests safe to repeat.",
    body: [{ type: "paragraph", text: "Back off on rate limits and keep requests safe to repeat." }],
  },
  {
    slug: "idempotency-keys",
    title: "Idempotency keys",
    topic: "Systems",
    date: "2026-06-20",
    readingMinutes: 8,
    summary: "What to store, for how long, and what to return on a retry.",
    pinned: 1,
    body: [{ type: "paragraph", text: "What to store, for how long, and what to return on a retry." }],
  },
  {
    slug: "java-messaging",
    title: "9.3 Messaging",
    topic: "Java",
    date: "2026-12-01",
    readingMinutes: 11,
    summary: "Messaging decouples services in time.",
    library: {
      library: javaLibrary,
      back: { href: "/notes", label: "Java" },
      previous: { title: "9.2 Microservice Patterns" },
      next: { title: "9.4 Docker and Kubernetes" },
    },
    body: [
      {
        type: "paragraph",
        text: "Messaging decouples services in time. A queue absorbs bursts, and a slow consumer no longer slows the producer down.",
      },
      { type: "heading", text: "9.3.1 Why messaging?" },
      {
        type: "paragraph",
        text: "The producer hands work to a broker and moves on. The consumer picks it up when it is ready.",
      },
      { type: "heading", text: "9.3.2 Kafka and RabbitMQ in brief" },
      {
        type: "table",
        columns: ["", "Apache Kafka", "RabbitMQ"],
        rows: [
          [
            "Core idea",
            "Distributed commit log; messages stay for a retention period",
            "Smart broker: routes messages from exchanges to queues",
          ],
          ["Order", "Guaranteed within a partition", "Per queue, may change with redelivery"],
          ["Replay", "Yes: reset the offset", "Normally no; streams plugin exists"],
        ],
      },
      {
        type: "tip",
        text: "in an interview, say what you give up. A queue adds delay, duplicates and one more thing to run.",
      },
      { type: "subheading", text: "Real Redis: pub/sub loses messages", toc: "9.3.3 Real Redis: pub/sub loses messages" },
      {
        type: "paragraph",
        text: "Redis started with persistence off on port 6390. Commands are exactly what I typed in redis-cli.",
      },
      {
        type: "code",
        language: "Text",
        code: `subscriber online; publish #1  reaches: 1
subscriber offline; publish #2 reaches: 0
-- what the subscriber saw:
subscribe news 1 message news first`,
      },
      { type: "quote", text: "Retry in one layer, and give it a budget." },
      { type: "heading", text: "9.3.4 Kafka's model in a toy" },
      {
        type: "paragraph",
        text: "A topic is a log split into partitions. Each consumer group keeps its own offset into each partition.",
      },
      { type: "heading", text: "Practice questions" },
      {
        type: "paragraph",
        text: "When would you pick a log over a broker? What happens to a pub/sub message when nobody is listening?",
      },
    ],
  },
];

/** Newest first. */
export const notes: readonly Note[] = [...unsorted].sort((a, b) => b.date.localeCompare(a.date));

/** Short notes, newest first; long notes live in their library instead. */
export const recentNotes = notes.filter((note) => !note.library);

export const pinnedNotes = notes
  .filter((note) => note.pinned !== undefined)
  .sort((a, b) => (a.pinned ?? 0) - (b.pinned ?? 0));

export function getNote(slug: string) {
  return notes.find((note) => note.slug === slug);
}

export function getRelatedNotes(note: Note, count = 2): readonly Note[] {
  if (note.related) return note.related.flatMap((slug) => getNote(slug) ?? []);
  return notes.filter((other) => other.slug !== note.slug && !other.library).slice(0, count);
}

/** Title and topic search; "retry" also finds "retries". */
export function searchNotes(query: string, topic: string) {
  const stem = query.trim().toLowerCase().replace(/(ies|es|s|y)$/, "");
  return notes.filter(
    (note) =>
      (topic === "All" || note.topic === topic) &&
      (!stem || `${note.title} ${note.topic}`.toLowerCase().includes(stem)),
  );
}

/** Headings a long note lists under "On this page", in order. */
export function getNoteOutline(note: Note) {
  return note.body.flatMap((block) => {
    if (block.type === "heading") return [{ text: block.text, label: block.text }];
    if (block.type === "subheading") return [{ text: block.text, label: block.toc ?? block.text }];
    return [];
  });
}
