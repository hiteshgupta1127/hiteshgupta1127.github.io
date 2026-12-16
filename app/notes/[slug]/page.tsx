import { notFound } from "next/navigation";

import { JsonLd } from "@/components/seo/json-ld";
import { LibrarySidebar } from "@/components/notes/library-sidebar";
import { LongNote } from "@/components/notes/long-note";
import { NoteBody } from "@/components/notes/note-body";
import { NoteRows } from "@/components/notes/note-list";
import { AppLink } from "@/components/ui/app-link";
import { PageIntro } from "@/components/ui/page-intro";
import { PageStack } from "@/components/ui/page-stack";
import { Section } from "@/components/ui/section";
import { getNote, getNoteOutline, getRelatedNotes, notes, type Note } from "@/content/notes";
import { profile } from "@/content/profile";
import { pageMetadata } from "@/content/seo";
import { formatDate, formatMonthYear } from "@/lib/format";
import { requireFullSite } from "@/lib/theme";

export function generateStaticParams() {
  return notes.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/notes/[slug]">) {
  requireFullSite();
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) return {};
  return pageMetadata({ path: `/notes/${slug}`, title: note.title, description: note.summary });
}

function Chapter({
  direction,
  chapter,
}: {
  direction: "Previous" | "Next";
  chapter: { title: string; slug?: string };
}) {
  const content = (
    <>
      <span className="font-mono text-tiny text-muted uppercase">
        {direction} {direction === "Previous" ? "←" : "→"}
      </span>
      <span className="text-secondary font-medium">{chapter.title}</span>
    </>
  );
  const box = "flex flex-col gap-1.5 rounded-control border border-line bg-surface px-4.5 py-4";
  return chapter.slug ? (
    <AppLink href={`/notes/${chapter.slug}`} className={`${box} transition-colors hover:border-line-strong`}>
      {content}
    </AppLink>
  ) : (
    <div className={box}>{content}</div>
  );
}

function LongNotePage({ note }: { note: Note & { library: NonNullable<Note["library"]> } }) {
  const { library, back, previous, next } = note.library;
  return (
    <LongNote
      back={back}
      eyebrow={`${note.topic} · ${formatMonthYear(note.date)} · ${note.readingMinutes} min read`}
      title={note.title}
      readingMinutes={note.readingMinutes}
      outline={getNoteOutline(note)}
      sidebar={<LibrarySidebar library={library} current={note.slug} />}
      footer={
        <nav aria-label="Chapters" className="grid gap-3 sm:grid-cols-2">
          {previous && <Chapter direction="Previous" chapter={previous} />}
          {next && <Chapter direction="Next" chapter={next} />}
        </nav>
      }
    >
      <NoteBody blocks={note.body} variant="long" />
    </LongNote>
  );
}

export default async function NotePage({ params }: PageProps<"/notes/[slug]">) {
  requireFullSite();
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();

  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: note.title,
    description: note.summary,
    datePublished: note.date,
    url: `${profile.url}/notes/${slug}`,
    author: { "@type": "Person", name: profile.name, url: profile.url },
  };

  if (note.library) {
    return (
      <>
        <JsonLd data={article} />
        <LongNotePage note={{ ...note, library: note.library }} />
      </>
    );
  }

  return (
    <article>
      <JsonLd data={article} />
      <PageStack>
        <PageIntro
          back={{ href: "/notes", label: "Notes" }}
          eyebrow={`${note.topic} · ${formatDate(note.date)} · ${note.readingMinutes} min read`}
          title={note.title}
          titleStyle="serif"
          gap="gap-4"
        />
        <NoteBody blocks={note.body} />
        <Section title="Related">
          <NoteRows notes={getRelatedNotes(note)} />
        </Section>
      </PageStack>
    </article>
  );
}
