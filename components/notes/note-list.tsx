import { AppLink } from "@/components/ui/app-link";
import type { Note } from "@/content/notes";
import { formatMonthDay, formatYear } from "@/lib/format";
import { theme } from "@/lib/theme";

const href = (note: Note) => `/notes/${note.slug}`;

/** Date · title · topic on wide screens; stacked on phones (grid layout: date and topic share a line above the title). */
export function NoteRows({ notes }: { notes: readonly Note[] }) {
  return (
    <ul className="flex flex-col">
      {notes.map((note) => (
        <li key={note.slug}>
          <AppLink
            href={href(note)}
            className={
              theme.grid
                ? "group flex flex-wrap items-baseline gap-x-6 gap-y-1 border-b border-line py-4 sm:flex-nowrap sm:gap-x-4"
                : "group flex flex-col gap-1 border-b border-line py-3.5 sm:flex-row sm:items-baseline sm:gap-4"
            }
          >
            <time dateTime={note.date} className={`shrink-0 font-mono text-label text-muted ${theme.grid ? "sm:w-18" : "sm:w-24"}`}>
              {formatMonthDay(note.date)}
            </time>
            <span
              className={`flex-1 text-row text-pretty underline-offset-4 group-hover:underline ${theme.grid ? "order-3 basis-full sm:order-none sm:basis-0" : ""}`}
            >
              {note.title}
            </span>
            <span
              className={`shrink-0 text-muted ${theme.grid ? "font-mono text-label" : "text-small"}`}
            >
              {note.topic}
            </span>
          </AppLink>
        </li>
      ))}
    </ul>
  );
}

/** Search results: title, one-line summary, then topic and date. */
export function NoteResults({ notes }: { notes: readonly Note[] }) {
  return (
    <ul className="flex flex-col">
      {notes.map((note) => (
        <li key={note.slug}>
          <AppLink
            href={href(note)}
            className={`group flex flex-col gap-1 border-b border-line ${theme.grid ? "py-4" : "py-3.5"}`}
          >
            <span className="text-row text-pretty underline-offset-4 group-hover:underline">{note.title}</span>
            <span className={`text-pretty ${theme.grid ? "text-copy" : "text-secondary"}`}>
              {note.resultSummary ?? note.summary}
            </span>
            <span className="font-mono text-label text-muted">
              {note.topic} · {formatMonthDay(note.date)}
            </span>
          </AppLink>
        </li>
      ))}
    </ul>
  );
}

export function NoteCards({ notes }: { notes: readonly Note[] }) {
  return (
    <ul className={`flex flex-col ${theme.grid ? "gap-4" : "gap-3"}`}>
      {notes.map((note) => (
        <li key={note.slug}>
          <AppLink
            href={href(note)}
            className="flex flex-col gap-2 rounded-card border border-line bg-surface p-6 transition-colors hover:border-line-strong"
          >
            <span className="flex items-baseline justify-between gap-4">
              <span data-card-title className={theme.grid ? "text-card-sm font-medium sm:text-title" : "text-title font-medium"}>
                {note.title}
              </span>
              <span className="font-mono text-label text-muted">{formatYear(note.date)}</span>
            </span>
            <span className={`text-pretty ${theme.grid ? "text-copy" : "text-secondary"}`}>{note.summary}</span>
            <span className="font-mono text-label text-muted">
              {note.topic} · {note.readingMinutes} min read
            </span>
          </AppLink>
        </li>
      ))}
    </ul>
  );
}
