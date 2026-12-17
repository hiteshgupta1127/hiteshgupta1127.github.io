import { AppLink } from "@/components/ui/app-link";
import { byLayout } from "@/lib/theme";

type LinkItem = { label: string; value: string; href: string };

const variants = byLayout({
  column: {
    /** Contact channels: muted address beside the name. */
    channels: { row: "py-4", label: "text-row sm:w-30", value: "text-row text-muted" },
    /** Page index (More): page name and a short line about it. */
    pages: {
      row: "py-3.5",
      label: "text-secondary sm:w-45 sm:text-row",
      value: "text-secondary",
    },
  },
  /** Grid layout: 16px throughout. */
  grid: {
    channels: { row: "py-4", label: "text-row sm:w-30", value: "text-row text-muted" },
    pages: { row: "py-4", label: "text-copy sm:w-45 sm:text-row", value: "text-copy" },
  },
});

/** Grid layout: no top rule, because the section already has one. */
const listRule = byLayout({ column: "border-t border-line", grid: "" });

type LinkListProps = { items: readonly LinkItem[]; variant?: keyof typeof variants };

export function LinkList({ items, variant = "channels" }: LinkListProps) {
  const style = variants[variant];
  return (
    <ul className={`flex flex-col ${listRule}`}>
      {items.map(({ label, value, href }) => (
        <li key={label}>
          <AppLink href={href} className={`group flex items-center gap-4 border-b border-line ${style.row}`}>
            <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
              <span className={`shrink-0 underline-offset-4 group-hover:underline ${style.label}`}>{label}</span>
              <span className={`min-w-0 flex-1 sm:truncate ${style.value}`}>{value}</span>
            </span>
          </AppLink>
        </li>
      ))}
    </ul>
  );
}
