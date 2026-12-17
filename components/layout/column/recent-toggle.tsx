import type { RecentToggleProps } from "@/components/layout/types";

/** A bare arrow that turns when the list is expanded. */
export function ColumnRecentToggle({ expanded, onToggle }: RecentToggleProps) {
  return (
    <button
      type="button"
      aria-expanded={expanded}
      aria-label={expanded ? "Show recent notes only" : "Show all notes"}
      onClick={onToggle}
      className={`cursor-pointer text-small text-muted transition-transform hover:text-foreground ${expanded ? "rotate-90" : ""}`}
    >
      →
    </button>
  );
}
