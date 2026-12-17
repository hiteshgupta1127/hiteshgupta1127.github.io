import type { Diagram, DiagramFlow, DiagramNode } from "@/content/projects";
import { byLayout } from "@/lib/theme";

type Step = DiagramFlow["steps"][number];

function isGroup(step: Step): step is readonly DiagramNode[] {
  return Array.isArray(step);
}

const nodeLayout = byLayout({
  column: "gap-0.5 sm:max-w-(--node-max) sm:py-2.25 sm:whitespace-normal",
  grid: "sm:py-2",
});

/** Wide screens (not the grid layout): a node stops growing at a fixed width and wraps its detail line. */
function Node({ name, detail }: DiagramNode) {
  return (
    <div
      className={`flex flex-col rounded-node-sm border border-line bg-surface px-3.5 py-2.5 text-center whitespace-nowrap sm:rounded-node sm:px-2 sm:text-left ${nodeLayout}`}
    >
      <span data-node-name className="text-small sm:text-label">
        {name}
      </span>
      <span className="font-mono text-label text-muted">{detail}</span>
    </div>
  );
}

/** Left-to-right flow on wider screens, top-to-bottom on phones. */
function Flow({ label, steps }: DiagramFlow) {
  return (
    <div className="flex flex-col items-center gap-2">
      <p className="font-mono text-label tracking-section text-muted uppercase">{label}</p>
      <ol className="flex flex-col items-center gap-1.5 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-y-3 sm:gap-x-1">
        {steps.map((step, index) => (
          <li key={index} className="flex flex-col items-center gap-1.5 sm:flex-row sm:gap-1">
            {index > 0 && (
              <span aria-hidden="true" className="px-1 text-small text-muted">
                <span className="sm:hidden">↓</span>
                <span className="hidden sm:inline">→</span>
              </span>
            )}
            {isGroup(step) ? (
              <div className="flex flex-wrap items-start justify-center gap-2 sm:flex-col sm:flex-nowrap">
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
    </div>
  );
}

export function ArchitectureDiagram({ diagram }: { diagram: Diagram }) {
  return (
    <figure className="flex flex-col items-center gap-6 rounded-card border border-line bg-surface p-6">
      {diagram.flows.map((flow) => (
        <Flow key={flow.label} {...flow} />
      ))}
      <figcaption className="text-center text-small text-pretty text-muted">{diagram.caption}</figcaption>
    </figure>
  );
}
