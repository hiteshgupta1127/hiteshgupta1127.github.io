import { AppLink } from "@/components/ui/app-link";
import type { Project } from "@/content/projects";
import { theme } from "@/lib/theme";

function Meta({ stack, highlight }: { stack: readonly string[]; highlight: string }) {
  return (
    <>
      {stack.join(" / ")} · <span className="whitespace-nowrap">{highlight}</span>
    </>
  );
}

/** V3.2 After: home cards (`teaser`) show the headline number and a case-study link instead of the meta line. */
function ProjectCardAfter({ project, teaser }: { project: Project; teaser: boolean }) {
  const short = teaser ? project.teaser : undefined;
  const headline = teaser ? project.headline : undefined;

  return (
    <AppLink
      href={`/projects/${project.slug}`}
      className="flex flex-col gap-2 rounded-card border border-line bg-surface p-6 transition-colors hover:border-line-strong"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-card-sm font-medium sm:text-section-sm">{project.name}</h3>
        <span className="font-mono text-label text-muted">{project.year}</span>
      </div>
      {short ? (
        <>
          <p className="text-copy text-pretty sm:hidden">{short.summary}</p>
          <p className="hidden text-copy text-pretty sm:block">{project.summary}</p>
        </>
      ) : (
        <p className="text-copy text-pretty">{project.summary}</p>
      )}
      {headline && (
        <p className="flex items-baseline gap-2">
          <span className="text-figure font-medium">{headline.value}</span>
          <span className="text-small leading-normal text-muted">{headline.label}</span>
        </p>
      )}
      {teaser ? (
        <>
          <p className="font-mono text-label text-muted sm:hidden">{(short?.stack ?? project.stack).join(" / ")}</p>
          <p className="hidden font-mono text-label text-muted sm:block">{project.stack.join(" / ")}</p>
          <span className="text-small leading-normal font-medium underline underline-offset-4">Read case study →</span>
        </>
      ) : (
        <p className="font-mono text-label text-muted">
          <Meta stack={project.stack} highlight={project.highlight} />
        </p>
      )}
    </AppLink>
  );
}

/** `teaser`: phones get the project's shorter summary and stack, if it has one. */
export function ProjectCard({ project, teaser = false }: { project: Project; teaser?: boolean }) {
  if (theme.after) return <ProjectCardAfter project={project} teaser={teaser} />;
  const short = teaser ? project.teaser : undefined;

  return (
    <AppLink
      href={`/projects/${project.slug}`}
      className="flex flex-col gap-2 rounded-card border border-line bg-surface p-6 transition-colors hover:border-line-strong"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-title">{project.name}</h3>
        <span className="font-mono text-label text-muted">{project.year}</span>
      </div>
      {short ? (
        <>
          <p className="text-secondary text-pretty sm:hidden">{short.summary}</p>
          <p className="hidden text-secondary text-pretty sm:block">{project.summary}</p>
          <p className="font-mono text-label text-muted sm:hidden">
            <Meta stack={short.stack} highlight={project.highlight} />
          </p>
          <p className="hidden font-mono text-label text-muted sm:block">
            <Meta stack={project.stack} highlight={project.highlight} />
          </p>
        </>
      ) : (
        <>
          <p className="text-secondary text-pretty">{project.summary}</p>
          <p className="font-mono text-label text-muted">
            <Meta stack={project.stack} highlight={project.highlight} />
          </p>
        </>
      )}
    </AppLink>
  );
}

export function ProjectList({ projects, teaser = false }: { projects: readonly Project[]; teaser?: boolean }) {
  return (
    <ul className={`flex flex-col ${theme.after ? "gap-4" : "gap-3"}`}>
      {projects.map((project) => (
        <li key={project.slug}>
          <ProjectCard project={project} teaser={teaser} />
        </li>
      ))}
    </ul>
  );
}
