import { ButtonLink, ButtonRow } from "@/components/ui/button-link";
import { DetailList } from "@/components/ui/detail-list";
import { PageIntro } from "@/components/ui/page-intro";
import { PageStack } from "@/components/ui/page-stack";
import { Section } from "@/components/ui/section";
import { education, jobs, resumeUpdated, skills, summary } from "@/content/experience";
import { profile } from "@/content/profile";
import { pageMetadata } from "@/content/seo";
import { requireFullSite, theme } from "@/lib/theme";

export const metadata = pageMetadata({ path: "/resume", title: "Résumé", description: summary });

export default function ResumePage() {
  requireFullSite();
  return (
    <PageStack>
      <PageIntro
        eyebrow={`Résumé · updated ${resumeUpdated}`}
        title={profile.name}
        titleStyle="name"
        accent="backend engineer, Java & AI."
      >
        <div className="pt-2">
          <ButtonRow>
            <ButtonLink variant="solid" href={profile.resumePdf} download>
              Download PDF
            </ButtonLink>
            <ButtonLink href={`mailto:${profile.email}`}>Email me</ButtonLink>
            <ButtonLink href={profile.links.linkedin}>{theme.grid ? "LinkedIn ↗" : "LinkedIn"}</ButtonLink>
          </ButtonRow>
        </div>
      </PageIntro>
      <Section title="Summary">
        <p className="max-w-reading text-body text-pretty sm:text-body-lg">{summary}</p>
      </Section>
      <Section title="Experience">
        <ol className={`flex flex-col ${theme.grid ? "gap-[30px] pt-1.5 max-sm:gap-[33px]" : "gap-8 pt-2"}`}>
          {jobs.map((job) => (
            <li
              key={`${job.company}-${job.period}`}
              className={`flex flex-col border-b border-line ${theme.grid ? "gap-2 pb-6" : "gap-2.5 pb-5"}`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 data-keep-sans className="text-row">
                  {"resumeRole" in job ? job.resumeRole : job.role} <span className="text-muted">· {job.company}</span>
                </h3>
                <span className="shrink-0 font-mono text-label text-muted uppercase">{job.period}</span>
              </div>
              <ul className={`flex flex-col ${theme.grid ? "gap-2" : "gap-2.5"}`}>
                {job.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className={
                      theme.grid ? "flex gap-2 text-copy text-pretty" : "flex gap-2.5 text-secondary text-pretty"
                    }
                  >
                    <span aria-hidden="true" className={`w-3.5 shrink-0 text-small ${theme.grid ? "text-muted" : ""}`}>
                      —
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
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
