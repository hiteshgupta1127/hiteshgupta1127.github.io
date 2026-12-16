import type { ArchitectureNode, Project } from "@/content/projects";
import { theme } from "@/lib/theme";

type Step = NonNullable<Project["architecture"]>["steps"][number];

function isGroup(step: Step): step is readonly ArchitectureNode[] {
  return Array.isArray(step);
}

/** Wide screens (not the grid layout): a node stops growing at a fixed width and wraps its detail line. */
function Node({ name, detail }: ArchitectureNode) {
  return (
    <div
      className={`flex flex-col rounded-node-sm border border-line bg-surface px-3.5 py-2.5 text-center whitespace-nowrap sm:rounded-node sm:px-2 sm:text-left ${theme.grid ? "sm:py-2" : "gap-0.5 sm:max-w-(--node-max) sm:py-2.25 sm:whitespace-normal"}`}
    >
      <span data-node-name className="text-small sm:text-label">
        {name}
      </span>
      <span className="font-mono text-label text-muted">{detail}</span>
    </div>
  );
}

/** Left-to-right flow on wider screens, top-to-bottom on phones. */
export function ArchitectureDiagram({ architecture }: { architecture: NonNullable<Project["architecture"]> }) {
  return (
    <figure className="flex flex-col items-center gap-4 rounded-card border border-line bg-surface p-6">
      <ol className="flex flex-col items-center gap-1.5 sm:flex-row sm:gap-1">
        {architecture.steps.map((step, index) => (
          <li key={index} className="flex flex-col items-center gap-1.5 sm:flex-row sm:gap-1">
            {index > 0 && (
              <span aria-hidden="true" className="px-1 text-small text-muted">
                <span className="sm:hidden">↓</span>
                <span className="hidden sm:inline">→</span>
              </span>
            )}
            {isGroup(step) ? (
              <div className="flex items-start gap-2 sm:flex-col">
                {step.map((node) => (
                  <Node key={node.name} {...node} />
                ))}
              </div>
            ) : (
              <Node {...step} />
            )}
          </li>
        ))}
      </ol>
      <figcaption className="text-center text-small text-pretty text-muted">{architecture.caption}</figcaption>
    </figure>
  );
}
