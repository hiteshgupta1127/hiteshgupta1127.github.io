import { notFound } from "next/navigation";

import { PageIntro, Section } from "@/components/layout";
import { ArchitectureDiagram } from "@/components/projects/architecture-diagram";
import { ButtonLink } from "@/components/ui/button-link";
import { CodeBlock } from "@/components/ui/code-block";
import { DetailList } from "@/components/ui/detail-list";
import { MetricList } from "@/components/ui/metric-list";
import { PageStack } from "@/components/ui/page-stack";
import { TextLink } from "@/components/ui/text-link";
import { profile } from "@/content/profile";
import { getNextProject, getProject, projects } from "@/content/projects";
import { pageMetadata } from "@/content/seo";
import { byLayout, requireFullSite } from "@/lib/theme";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  requireFullSite();
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({ path: `/projects/${slug}`, title: project.name, description: project.summary });
}

const layoutStyles = byLayout<{ aside: string; contact: string; overviewLabel?: 30 }>({
  column: { aside: "pt-5", contact: "" },
  grid: { aside: "pt-6 lg:pl-column", contact: "lg:pl-column", overviewLabel: 30 },
});

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  requireFullSite();
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = getNextProject(slug);

  const overview = [
    ...project.overview.filter(({ label }) => label !== "Impact"),
    { label: "Source", value: "GitHub", href: project.repo },
  ];

  const nextProject = (
    <nav
      aria-label="Next project"
      className={`flex items-baseline justify-between gap-4 border-t border-line ${layoutStyles.aside}`}
    >
      <span className="font-mono text-label tracking-section uppercase">Next project</span>
      <span className="text-row">
        <TextLink href={`/projects/${next.slug}`} tone="default">
          {next.name}
        </TextLink>
      </span>
    </nav>
  );

  const intro = (
    <PageIntro
      back={{ href: "/projects", label: "Projects" }}
      eyebrow={`Project · ${project.year}`}
      title={project.name}
      accent={project.tagline}
    />
  );

  const sections = (
    <>
      <Section title="Problem">
        <p className="max-w-reading text-body text-pretty sm:text-body-lg">{project.problem}</p>
      </Section>
      <Section title="Results">
        <MetricList items={project.results} />
      </Section>
      <Section title="Approach">
        <p className="max-w-reading text-body text-pretty sm:text-body-lg">{project.approach}</p>
        {project.code && <CodeBlock code={project.code} scroll />}
      </Section>
      {project.diagrams.map((diagram) => (
        <Section key={diagram.title} title={diagram.title}>
          <ArchitectureDiagram diagram={diagram} />
        </Section>
      ))}
      <Section title="Overview">
        <DetailList items={overview} phoneLabel={30} labelWidth={layoutStyles.overviewLabel} />
      </Section>
      {nextProject}
    </>
  );

  return (
    <PageStack>
      {intro}
      {sections}
      <div className={`flex flex-col gap-4 ${layoutStyles.contact}`}>
        <p className="font-mono text-label tracking-section text-muted uppercase">Get in touch</p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <ButtonLink variant="solid" href={`mailto:${profile.email}`} className="h-12">
            Email me
          </ButtonLink>
          <ButtonLink href="/resume" className="h-12">
            View resume
          </ButtonLink>
        </div>
      </div>
    </PageStack>
  );
}
