import type { RecentToggleProps } from "@/components/layout/types";

/** A text link. */
export function GridRecentToggle({ expanded, onToggle }: RecentToggleProps) {
  return (
    <button
      type="button"
      aria-expanded={expanded}
      onClick={onToggle}
      className="inline-flex w-fit cursor-pointer items-center gap-1.5 max-sm:-my-3 max-sm:min-h-11 text-small text-muted underline-offset-4 transition-colors hover:text-foreground hover:underline"
    >
      {expanded ? "Fewer notes" : "All notes"}
    </button>
  );
}
