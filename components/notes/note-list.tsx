import { AppLink } from "@/components/ui/app-link";
import type { Note } from "@/content/notes";
import { formatMonthDay, formatYear } from "@/lib/format";
import { theme } from "@/lib/theme";

const href = (note: Note) => `/notes/${note.slug}`;

/** Date · title · topic on wide screens; stacked on phones. */
export function NoteRows({ notes }: { notes: readonly Note[] }) {
  return (
    <ul className="flex flex-col">
      {notes.map((note) => (
        <li key={note.slug}>
          <AppLink
            href={href(note)}
            className={`group flex flex-col gap-1 border-b border-line sm:flex-row sm:items-baseline sm:gap-4 ${theme.after ? "py-4" : "py-3.5"}`}
          >
            <time dateTime={note.date} className="shrink-0 font-mono text-label text-muted sm:w-24">
              {formatMonthDay(note.date)}
            </time>
            <span className="flex-1 text-row text-pretty underline-offset-4 group-hover:underline">{note.title}</span>
            <span className="shrink-0 text-small text-muted">{note.topic}</span>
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
            className={`group flex flex-col gap-1 border-b border-line ${theme.after ? "py-4" : "py-3.5"}`}
          >
            <span className="text-row text-pretty underline-offset-4 group-hover:underline">{note.title}</span>
            <span className={`text-pretty ${theme.after ? "text-copy" : "text-secondary"}`}>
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
    <ul className={`flex flex-col ${theme.after ? "gap-4" : "gap-3"}`}>
      {notes.map((note) => (
        <li key={note.slug}>
          <AppLink
            href={href(note)}
            className="flex flex-col gap-2 rounded-card border border-line bg-surface p-6 transition-colors hover:border-line-strong"
          >
            <span className="flex items-baseline justify-between gap-4">
              <span className={theme.after ? "text-card-sm font-medium sm:text-section-sm" : "text-title"}>
                {note.title}
              </span>
              <span className="font-mono text-label text-muted">{formatYear(note.date)}</span>
            </span>
            <span className={`text-pretty ${theme.after ? "text-copy" : "text-secondary"}`}>{note.summary}</span>
            <span className="font-mono text-label text-muted">
              {note.topic} · {note.readingMinutes} min read
            </span>
          </AppLink>
        </li>
      ))}
    </ul>
  );
}
