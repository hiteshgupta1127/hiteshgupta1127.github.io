import { notFound } from "next/navigation";

import { ReviewProject } from "@/components/review/project";
import { ArchitectureDiagram } from "@/components/projects/architecture-diagram";
import { ButtonLink, ButtonRow } from "@/components/ui/button-link";
import { CodeBlock } from "@/components/ui/code-block";
import { DetailList } from "@/components/ui/detail-list";
import { MetricList } from "@/components/ui/metric-list";
import { PageIntro } from "@/components/ui/page-intro";
import { PageStack } from "@/components/ui/page-stack";
import { Section } from "@/components/ui/section";
import { TextLink } from "@/components/ui/text-link";
import { profile } from "@/content/profile";
import { getNextProject, getProject, projects } from "@/content/projects";
import { pageMetadata } from "@/content/seo";
import { requireFullSite, theme } from "@/lib/theme";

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

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  requireFullSite();
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = getNextProject(slug);

  if (theme.review) return <ReviewProject project={project} next={next} />;

  if (theme.after) {
    return (
      <PageStack>
        <PageIntro
          back={{ href: "/projects", label: "Projects" }}
          eyebrow={`Project · ${project.year}`}
          title={project.name}
          accent={project.tagline}
        />
        <Section title="Results">
          <MetricList items={project.results} />
        </Section>
        <Section title="Overview">
          <DetailList items={project.overview} phoneLabel={30} labelWidth={30} />
        </Section>
        {project.architecture && (
          <Section title="Architecture">
            <ArchitectureDiagram architecture={project.architecture} />
          </Section>
        )}
        <Section title="Problem">
          <p className="max-w-reading text-body text-pretty sm:text-body-lg">{project.problem}</p>
        </Section>
        <Section title="Approach">
          <p className="max-w-reading text-body text-pretty sm:text-body-lg">{project.approach}</p>
          {project.code && <CodeBlock code={project.code} />}
        </Section>
        <nav
          aria-label="Next project"
          className="flex items-baseline justify-between gap-4 border-t border-line pt-6 lg:pl-column"
        >
          <span className="font-mono text-label tracking-section uppercase">Next project</span>
          <span className="text-row">
            <TextLink href={`/projects/${next.slug}`} tone="default">
              {next.name}
            </TextLink>
          </span>
        </nav>
        <div className="lg:pl-column">
          <ButtonRow>
            <ButtonLink variant="solid" href={`mailto:${profile.email}`}>
              Email me
            </ButtonLink>
            <ButtonLink href="/resume">View résumé</ButtonLink>
          </ButtonRow>
        </div>
      </PageStack>
    );
  }

  return (
    <PageStack>
      <PageIntro
        back={{ href: "/projects", label: "Projects" }}
        eyebrow={`Project · ${project.year}`}
        title={project.name}
        accent={project.tagline}
      />
      <Section title="Overview">
        <DetailList items={project.overview} phoneLabel={30} />
      </Section>
      {project.architecture && (
        <Section title="Architecture">
          <ArchitectureDiagram architecture={project.architecture} />
        </Section>
      )}
      <Section title="Problem">
        <p className="max-w-reading text-body text-pretty sm:text-body-lg">{project.problem}</p>
      </Section>
      <Section title="Approach">
        <p className="max-w-reading text-body text-pretty sm:text-body-lg">{project.approach}</p>
        {project.code && <CodeBlock code={project.code} />}
      </Section>
      <Section title="Results">
        <MetricList items={project.results} />
      </Section>
      <nav aria-label="Next project" className="flex items-baseline justify-between gap-4 border-t border-line pt-5">
        <span className="font-mono text-label tracking-section uppercase">Next project</span>
        <span className="text-row">
          <TextLink href={`/projects/${next.slug}`} tone="default">
            {next.name}
          </TextLink>
        </span>
      </nav>
    </PageStack>
  );
}
