import { AppLink } from "@/components/ui/app-link";
import { ButtonLink } from "@/components/ui/button-link";
import { CodeBlock } from "@/components/ui/code-block";
import { TextLink } from "@/components/ui/text-link";
import { profile } from "@/content/profile";
import type { ArchitectureNode, Project } from "@/content/projects";

type Step = NonNullable<Project["architecture"]>["steps"][number];

function Node({ name, detail, narrow = false }: ArchitectureNode & { narrow?: boolean }) {
  return (
    <div
      className={`flex flex-1 flex-col gap-1 rounded-card border border-line bg-subtle py-4 text-center ${narrow ? "px-1" : "px-4"}`}
    >
      <span className="text-small leading-5">{name}</span>
      <span className="font-mono text-caption leading-5 text-muted">{detail}</span>
    </div>
  );
}

/** Top to bottom at every size, each step one box wide; a group of boxes shares a row. */
function Diagram({ architecture }: { architecture: NonNullable<Project["architecture"]> }) {
  return (
    <figure className="flex flex-col items-center gap-4 rounded-card border border-line bg-surface p-6 sm:p-8">
      {architecture.steps.map((step: Step, index) => (
        <div key={index} className="flex w-full max-w-90 flex-col items-center gap-4">
          {index > 0 && (
            <span aria-hidden="true" className="text-row leading-6.25">
              ↓
            </span>
          )}
          <div className="flex w-full gap-4">
            {Array.isArray(step) ? step.map((node) => <Node key={node.name} {...node} narrow />) : <Node {...(step as ArchitectureNode)} />}
          </div>
        </div>
      ))}
      <figcaption className="text-center text-small leading-normal text-pretty">{architecture.caption}</figcaption>
    </figure>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-section-sm font-semibold sm:text-review-heading">{title}</h2>
      {children}
    </section>
  );
}

export function ReviewProject({ project, next }: { project: Project; next: Project }) {
  const role = project.overview.find(({ label }) => label === "Role")?.value;
  const overview = project.overview.filter(({ label }) => label !== "Impact");
  const lead = project.review?.lead ?? project.tagline.charAt(0).toUpperCase() + project.tagline.slice(1);

  return (
    <>
      <header className="flex flex-col gap-4 pt-12 pb-8 sm:pt-16 sm:pb-12">
        <span className="flex min-h-11 items-center text-small">
          <TextLink href="/projects" direction="back">
            All projects
          </TextLink>
        </span>
        <p className="font-mono text-label tracking-eyebrow text-muted uppercase">
          Case study · {project.year}
          {role && ` · ${role}`}
        </p>
        <h1 className="text-review-title-sm font-semibold sm:text-review-title">{project.name}</h1>
        <p className="max-w-measure text-review-lead text-pretty text-muted">{lead}</p>
      </header>

      <section aria-label="Results" className="grid gap-4 pb-12 sm:grid-cols-3 sm:gap-6 sm:pb-16">
        {project.results.map(({ value, label }) => (
          <div key={label} className="flex flex-col gap-2 rounded-card border border-line bg-surface p-6">
            <span className="review-display text-review-title-sm font-semibold sm:text-review-title">{value}</span>
            <span className="text-small leading-normal text-muted">{label.charAt(0).toLowerCase() + label.slice(1)}</span>
          </div>
        ))}
      </section>

      <div className="flex flex-col gap-12 border-t border-line pt-12 pb-16 sm:pb-24 lg:flex-row lg:gap-6 lg:pt-16">
        <section aria-labelledby="overview-title" className="flex flex-col gap-4 lg:w-96 lg:shrink-0 lg:self-start lg:pr-12">
          <h2 id="overview-title" className="font-mono text-label tracking-eyebrow text-muted uppercase">
            Overview
          </h2>
          <dl className="flex flex-col gap-4">
            {overview.map(({ label, value }) => (
              <div key={label} className="flex flex-col gap-4 border-t border-line pt-4">
                <dt className="text-small leading-normal text-muted">{label}</dt>
                <dd className="text-copy">{value.replace(" — ", " to ")}</dd>
              </div>
            ))}
          </dl>
        </section>
        <div className="flex min-w-0 flex-1 flex-col gap-12 sm:gap-16">
          <Block title="Problem">
            <p className="max-w-measure text-review-body text-pretty">{project.problem}</p>
          </Block>
          <Block title="Approach">
            <p className="max-w-measure text-review-body text-pretty">{project.approach}</p>
            {project.code && <CodeBlock code={project.code} fill />}
          </Block>
          {project.architecture && (
            <Block title="Architecture">
              <Diagram architecture={project.architecture} />
            </Block>
          )}
        </div>
      </div>

      <nav
        aria-label="Next project"
        className="flex flex-col gap-6 border-t border-line py-12 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex flex-col gap-1">
          <span className="font-mono text-label tracking-eyebrow text-muted uppercase">Next project</span>
          <AppLink href={`/projects/${next.slug}`} className="text-section-sm font-semibold hover:text-muted">
            {next.name} →
          </AppLink>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <ButtonLink variant="solid" href={`mailto:${profile.email}`}>
            Email me
          </ButtonLink>
          <ButtonLink href="/resume">View résumé</ButtonLink>
        </div>
      </nav>
    </>
  );
}
