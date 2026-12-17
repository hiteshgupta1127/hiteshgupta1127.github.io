import { AppLink } from "@/components/ui/app-link";
import type { Project } from "@/content/projects";
import { byLayout } from "@/lib/theme";

function Meta({ stack, highlight }: { stack: readonly string[]; highlight: string }) {
  return (
    <>
      {stack.join(" / ")} · <span className="whitespace-nowrap">{highlight}</span>
    </>
  );
}

const cardStyles = {
  column: { name: "text-title", summary: "text-secondary" },
  grid: { name: "text-card-sm sm:text-section-sm", summary: "text-copy" },
  /** The home page's cards look the same in both layouts. */
  teaser: { name: "text-card-sm sm:text-title", summary: "text-copy" },
};

/** `teaser`: phones get the project's shorter summary and stack, if it has one, and a case-study link closes the card. */
export function ProjectCard({ project, teaser = false }: { project: Project; teaser?: boolean }) {
  const short = teaser ? project.teaser : undefined;
  const style = teaser ? cardStyles.teaser : byLayout(cardStyles);

  return (
    <AppLink
      href={`/projects/${project.slug}`}
      className="flex flex-col gap-2 rounded-card border border-line bg-surface p-6 transition-colors hover:border-line-strong"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3 className={`font-medium ${style.name}`}>{project.name}</h3>
        <span className="font-mono text-label text-muted">{project.year}</span>
      </div>
      {short ? (
        <>
          <p className={`text-pretty sm:hidden ${style.summary}`}>{short.summary}</p>
          <p className={`hidden text-pretty sm:block ${style.summary}`}>{project.summary}</p>
        </>
      ) : (
        <p className={`text-pretty ${style.summary}`}>{project.summary}</p>
      )}
      {teaser ? (
        <>
          <p className="font-mono text-label text-muted sm:hidden">{(short?.stack ?? project.stack).join(" / ")}</p>
          <p className="hidden font-mono text-label text-muted sm:block">{project.stack.join(" / ")}</p>
          <span className="text-small leading-normal font-medium underline underline-offset-4">Read case study</span>
        </>
      ) : (
        <p className="font-mono text-label text-muted">
          <Meta stack={project.stack} highlight={project.highlight} />
        </p>
      )}
    </AppLink>
  );
}

const listGap = byLayout({ column: "gap-3", grid: "gap-4" });

export function ProjectList({ projects, teaser = false }: { projects: readonly Project[]; teaser?: boolean }) {
  return (
    <ul className={`flex flex-col ${listGap}`}>
      {projects.map((project) => (
        <li key={project.slug}>
          <ProjectCard project={project} teaser={teaser} />
        </li>
      ))}
    </ul>
  );
}
