import { AppLink } from "@/components/ui/app-link";
import { theme } from "@/lib/theme";

type LinkItem = { label: string; value: string; href: string };

const variants = {
  /** Contact channels: muted address beside the name. */
  channels: {
    row: "py-4",
    label: "text-row sm:w-30",
    value: "text-row text-muted",
    arrow: "text-row",
  },
  /** Page index (More): page name and a short line about it. */
  pages: {
    row: "py-3.5",
    label: "text-secondary sm:w-45 sm:text-row",
    value: "text-secondary",
    arrow: "text-small",
  },
} as const;

/** Grid layout: 16px throughout, and no top rule (the section already has one). */
const gridVariants = {
  channels: variants.channels,
  pages: { row: "py-4", label: "text-copy sm:w-45 sm:text-row", value: "text-copy", arrow: "text-small" },
} as const;

type LinkListProps = { items: readonly LinkItem[]; variant?: keyof typeof variants };

export function LinkList({ items, variant = "channels" }: LinkListProps) {
  const style = theme.grid ? gridVariants[variant] : variants[variant];
  return (
    <ul className={`flex flex-col ${theme.grid ? "" : "border-t border-line"}`}>
      {items.map(({ label, value, href }) => (
        <li key={label}>
          <AppLink href={href} className={`group flex items-center gap-4 border-b border-line ${style.row}`}>
            <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
              <span className={`shrink-0 underline-offset-4 group-hover:underline ${style.label}`}>{label}</span>
              <span className={`min-w-0 flex-1 sm:truncate ${style.value}`}>{value}</span>
            </span>
            {href.startsWith("/") && (
              <span aria-hidden="true" className={`text-muted ${style.arrow}`}>
                →
              </span>
            )}
          </AppLink>
        </li>
      ))}
    </ul>
  );
}
