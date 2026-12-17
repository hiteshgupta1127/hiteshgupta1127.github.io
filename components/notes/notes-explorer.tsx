"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

import { PageIntro, RecentToggle, SearchIcon, Section } from "@/components/layout";
import { NoteCards, NoteResults, NoteRows } from "@/components/notes/note-list";
import { PageStack } from "@/components/ui/page-stack";
import { byLayout } from "@/lib/theme";
import { noteTopics, pinnedNotes, recentNotes, searchNotes } from "@/content/notes";

const topics = ["All", ...noteTopics] as const;
const recentCount = 5;

const layoutStyles = byLayout({
  column: {
    chip: "h-10 px-5",
    chipOn: "bg-foreground text-canvas",
    search: "",
    input: "border-line px-4",
    clear: "",
  },
  grid: {
    chip: "h-11 px-6",
    chipOn: "border border-line-strong bg-subtle text-foreground",
    search: "max-w-measure",
    input: "border-line-control pr-4 pl-11",
    clear: "h-12",
  },
});

const chip = `inline-flex cursor-pointer items-center rounded-full text-control font-medium transition-colors ${layoutStyles.chip}`;
const chipStyles = {
  on: `${chip} ${layoutStyles.chipOn}`,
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
      <div className={`relative w-full ${layoutStyles.search}`}>
        <SearchIcon />
        <input
          type="search"
          value={query}
          onChange={(event) => update(event.target.value, topic)}
          placeholder="Search notes"
          aria-label="Search notes"
          className={`h-11 w-full rounded-control border bg-surface text-row placeholder:text-muted ${layoutStyles.input}`}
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
                  className={`${chipStyles.off} ${layoutStyles.clear}`}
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
          recentNotes.length > recentCount && (
            <RecentToggle expanded={showAll} onToggle={() => setShowAll(!showAll)} />
          )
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
