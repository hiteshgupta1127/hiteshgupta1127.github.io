import { PageIntro, Section } from "@/components/layout";
import { ButtonLink, ButtonRow } from "@/components/ui/button-link";
import { DetailList } from "@/components/ui/detail-list";
import { PageStack } from "@/components/ui/page-stack";
import { education, jobs, projects, resumeUpdated, skills, summary, summaryShort } from "@/content/experience";
import { profile } from "@/content/profile";
import { pageMetadata } from "@/content/seo";
import { byLayout, requireFullSite } from "@/lib/theme";

export const metadata = pageMetadata({ path: "/resume", title: "Resume", description: summaryShort });

const layoutStyles = byLayout({
  column: {
    jobs: "gap-8 pt-2",
    job: "gap-2.5 pb-5",
    highlights: "gap-2.5",
    highlight: "gap-2.5 text-secondary",
    dash: "",
  },
  grid: {
    jobs: "gap-[30px] pt-1.5 max-sm:gap-[33px]",
    job: "gap-2 pb-6",
    highlights: "gap-2",
    highlight: "gap-2 text-copy",
    dash: "text-muted",
  },
});

type Entry = {
  role: string;
  resumeRole?: string;
  company: string;
  period: string;
  scope: string;
  href?: string;
  highlights: readonly string[];
};

function EntryList({ entries }: { entries: readonly Entry[] }) {
  return (
    <ol className={`flex flex-col ${layoutStyles.jobs}`}>
      {entries.map((entry) => (
        <li
          key={`${entry.role}-${entry.company}-${entry.period}`}
          className={`flex flex-col border-b border-line ${layoutStyles.job}`}
        >
          <div className="flex items-center justify-between gap-3">
            <h3 data-keep-sans className="text-row font-medium">
              {entry.resumeRole ?? entry.role} <span className="text-muted">· {entry.company}</span>
            </h3>
            <span className="shrink-0 font-mono text-label text-muted uppercase">{entry.period}</span>
          </div>
          <div className="flex items-center justify-between gap-x-4 gap-y-1">
            <p className="text-small text-muted text-pretty">{entry.scope}</p>
            {entry.href && (
              <a
                href={entry.href}
                target="_blank"
                rel="noreferrer"
                className="-my-3 flex min-h-11 shrink-0 items-center text-small text-muted underline underline-offset-2 transition-colors hover:text-foreground"
              >
                GitHub
              </a>
            )}
          </div>
          <ul className={`flex flex-col ${layoutStyles.highlights}`}>
            {entry.highlights.map((highlight) => (
              <li key={highlight} className={`flex text-pretty ${layoutStyles.highlight}`}>
                <span aria-hidden="true" className={`w-3.5 shrink-0 text-small ${layoutStyles.dash}`}>
                  —
                </span>
                {highlight}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

export default function ResumePage() {
  requireFullSite();
  return (
    <PageStack>
      <PageIntro
        eyebrow={`Resume · updated ${resumeUpdated}`}
        title={profile.name}
        titleStyle="name"
        accent="Software engineer building backend and AI systems."
      >
        <div className="pt-2">
          <ButtonRow>
            <ButtonLink variant="solid" href={profile.resumePdf} download>
              Download PDF
            </ButtonLink>
            <ButtonLink href={`mailto:${profile.email}`}>Email me</ButtonLink>
            <ButtonLink href={profile.links.linkedin}>LinkedIn</ButtonLink>
          </ButtonRow>
        </div>
      </PageIntro>
      <Section title="Summary">
        <p className="max-w-reading text-body text-pretty sm:text-body-lg">{summary}</p>
      </Section>
      <Section title="Experience">
        <EntryList entries={jobs} />
      </Section>
      <Section title="Projects">
        <EntryList entries={projects} />
      </Section>
      <Section title="Skills">
        <DetailList items={skills} phoneLabel={30} uppercase labelWidth={30} />
      </Section>
      <Section title="Education">
        <DetailList items={education} labelWidth={30} />
      </Section>
    </PageStack>
  );
}
