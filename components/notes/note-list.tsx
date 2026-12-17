import { AppLink } from "@/components/ui/app-link";
import type { Note } from "@/content/notes";
import { formatMonthDay, formatYear } from "@/lib/format";
import { byLayout } from "@/lib/theme";

const href = (note: Note) => `/notes/${note.slug}`;

const rowStyles = byLayout({
  column: {
    row: "flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:gap-4",
    date: "sm:w-24",
    title: "",
    topic: "text-small",
  },
  grid: {
    row: "flex-wrap items-baseline gap-x-6 gap-y-1 py-4 sm:flex-nowrap sm:gap-x-4",
    date: "sm:w-18",
    title: "order-3 basis-full sm:order-none sm:basis-0",
    topic: "font-mono text-label",
  },
});

const resultStyles = byLayout({
  column: { row: "py-3.5", summary: "text-secondary" },
  grid: { row: "py-4", summary: "text-copy" },
});

const cardStyles = byLayout({
  column: { list: "gap-3", title: "text-title", summary: "text-secondary" },
  grid: { list: "gap-4", title: "text-card-sm sm:text-title", summary: "text-copy" },
});

/** Date · title · topic on wide screens; stacked on phones (grid layout: date and topic share a line above the title). */
export function NoteRows({ notes }: { notes: readonly Note[] }) {
  return (
    <ul className="flex flex-col">
      {notes.map((note) => (
        <li key={note.slug}>
          <AppLink
            href={href(note)}
            className={`group flex border-b border-line ${rowStyles.row}`}
          >
            <time dateTime={note.date} className={`shrink-0 font-mono text-label text-muted ${rowStyles.date}`}>
              {formatMonthDay(note.date)}
            </time>
            <span
              className={`flex-1 text-row text-pretty underline-offset-4 group-hover:underline ${rowStyles.title}`}
            >
              {note.title}
            </span>
            <span className={`shrink-0 text-muted ${rowStyles.topic}`}>{note.topic}</span>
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
            className={`group flex flex-col gap-1 border-b border-line ${resultStyles.row}`}
          >
            <span className="text-row text-pretty underline-offset-4 group-hover:underline">{note.title}</span>
            <span className={`text-pretty ${resultStyles.summary}`}>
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
    <ul className={`flex flex-col ${cardStyles.list}`}>
      {notes.map((note) => (
        <li key={note.slug}>
          <AppLink
            href={href(note)}
            className="flex flex-col gap-2 rounded-card border border-line bg-surface p-6 transition-colors hover:border-line-strong"
          >
            <span className="flex items-baseline justify-between gap-4">
              <span data-card-title className={`font-medium ${cardStyles.title}`}>
                {note.title}
              </span>
              <span className="font-mono text-label text-muted">{formatYear(note.date)}</span>
            </span>
            <span className={`text-pretty ${cardStyles.summary}`}>{note.summary}</span>
            <span className="font-mono text-label text-muted">
              {note.topic} · {note.readingMinutes} min read
            </span>
          </AppLink>
        </li>
      ))}
    </ul>
  );
}
