"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

import { NoteCards, NoteResults, NoteRows } from "@/components/notes/note-list";
import { PageIntro } from "@/components/ui/page-intro";
import { PageStack } from "@/components/ui/page-stack";
import { theme } from "@/lib/theme";
import { Section } from "@/components/ui/section";
import { noteTopics, pinnedNotes, recentNotes, searchNotes } from "@/content/notes";

const topics = ["All", ...noteTopics] as const;
const recentCount = 5;

const chip = theme.grid
  ? "inline-flex h-11 cursor-pointer items-center rounded-full px-6 text-control font-medium transition-colors"
  : "inline-flex h-10 cursor-pointer items-center rounded-full px-5 text-control font-medium transition-colors";
const chipStyles = {
  on: theme.grid
    ? `${chip} border border-line-strong bg-subtle text-foreground`
    : `${chip} bg-foreground text-canvas`,
  off: `${chip} border border-line-control text-foreground hover:bg-subtle`,
};

/** Keeps the search in the address bar, so a search can be shared or reloaded. */
function writeUrl(query: string, topic: string) {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (topic !== "All") params.set("topic", topic);
  const search = params.toString();
  window.history.replaceState(null, "", search ? `?${search}` : window.location.pathname);
}

type ExplorerProps = { intro: string; initialQuery?: string; initialTopic?: string };

export function NotesExplorerView({ intro, initialQuery = "", initialTopic = "All" }: ExplorerProps) {
  const [query, setQuery] = useState(initialQuery);
  const [topic, setTopic] = useState(initialTopic);
  const [showAll, setShowAll] = useState(false);

  const searching = query.trim() !== "" || topic !== "All";
  const results = searching ? searchNotes(query, topic) : [];

  function update(nextQuery: string, nextTopic: string) {
    setQuery(nextQuery);
    setTopic(nextTopic);
    writeUrl(nextQuery.trim(), nextTopic);
  }

  const controls = (
    <>
      <div className={`relative w-full ${theme.grid ? "max-w-measure" : ""}`}>
        {theme.grid && (
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted"
          >
            <circle cx="7" cy="7" r="4.5" />
            <path d="m10.5 10.5 3 3" />
          </svg>
        )}
        <input
          type="search"
          value={query}
          onChange={(event) => update(event.target.value, topic)}
          placeholder="Search notes"
          aria-label="Search notes"
          className={`h-11 w-full rounded-control border bg-surface text-row placeholder:text-muted ${theme.grid ? "border-line-control pr-4 pl-11" : "border-line px-4"}`}
        />
      </div>
      <ul
        aria-label="Topics"
        className="flex gap-2 max-sm:-mx-6 max-sm:overflow-x-auto max-sm:px-6 max-sm:*:shrink-0 sm:flex-wrap"
      >
        {topics.map((name) => (
          <li key={name}>
            <button
              type="button"
              aria-pressed={topic === name}
              onClick={() => update(query, name)}
              className={topic === name ? chipStyles.on : chipStyles.off}
            >
              {name}
            </button>
          </li>
        ))}
      </ul>
    </>
  );

  if (searching) {
    return (
      <PageStack>
        <PageIntro eyebrow="Search" title="Find a note.">
          {controls}
        </PageIntro>
        <Section title={`${results.length} ${results.length === 1 ? "result" : "results"}`}>
          {results.length > 0 ? (
            <NoteResults notes={results} />
          ) : (
            <div className="flex flex-col gap-6">
              <p className="max-w-lead text-body text-pretty sm:text-body-lg">
                No notes match “{query.trim() || topic}”. Try a shorter word or pick a topic.
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => update("", "All")}
                  className={theme.grid ? `${chipStyles.off} h-12` : chipStyles.off}
                >
                  Clear search
                </button>
              </div>
            </div>
          )}
        </Section>
        {results.length === 0 && (
          <Section title="Recent">
            <NoteRows notes={recentNotes.slice(0, 3)} />
          </Section>
        )}
      </PageStack>
    );
  }

  return (
    <PageStack>
      <PageIntro eyebrow="Notes" title="Today I learned." accent="Short, specific, searchable.">
        <p className="max-w-lead text-body text-pretty sm:text-body-lg">{intro}</p>
        {controls}
      </PageIntro>
      <Section title="Pinned">
        <NoteCards notes={pinnedNotes} />
      </Section>
      <Section
        title="Recent"
        aside={
          recentNotes.length > recentCount &&
          (theme.grid ? (
            <button
              type="button"
              aria-expanded={showAll}
              onClick={() => setShowAll(!showAll)}
              className="inline-flex w-fit cursor-pointer items-center gap-1.5 max-sm:-my-3 max-sm:min-h-11 text-small text-muted underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              {showAll ? "Fewer notes" : "All notes"}
              <span aria-hidden="true">→</span>
            </button>
          ) : (
            <button
              type="button"
              aria-expanded={showAll}
              aria-label={showAll ? "Show recent notes only" : "Show all notes"}
              onClick={() => setShowAll(!showAll)}
              className={`cursor-pointer text-small text-muted transition-transform hover:text-foreground ${showAll ? "rotate-90" : ""}`}
            >
              →
            </button>
          ))
        }
      >
        <NoteRows notes={showAll ? recentNotes : recentNotes.slice(0, recentCount)} />
      </Section>
    </PageStack>
  );
}

/** Reads ?q= and ?topic= once, then keeps state locally. */
export function NotesExplorer({ intro }: { intro: string }) {
  const params = useSearchParams();
  const topic = params.get("topic") ?? "All";
  return (
    <NotesExplorerView
      intro={intro}
      initialQuery={params.get("q") ?? ""}
      initialTopic={topics.includes(topic as (typeof topics)[number]) ? topic : "All"}
    />
  );
}
