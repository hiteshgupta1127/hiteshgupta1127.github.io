import { theme } from "@/lib/theme";

/** `href` turns the meta text into a link, such as "Verify ↗". */
type Detail = { label: string; value: string; meta?: string; href?: string };

/** Label column width on phones; without one, phone rows stack. */
const phoneLabelWidths = { 20: "w-20", 24: "w-24", 25: "w-25", 30: "w-30" } as const;

/** V3.2 After: label column width from tablet up (140px unless set). */
const labelWidths = { 20: "sm:w-20", 25: "sm:w-25", 30: "sm:w-30", 35: "sm:w-35" } as const;

type DetailListProps = {
  items: readonly Detail[];
  phoneLabel?: keyof typeof phoneLabelWidths;
  uppercase?: boolean;
  labelWidth?: keyof typeof labelWidths;
};

export function DetailList({ items, phoneLabel, uppercase = false, labelWidth = 35 }: DetailListProps) {
  const row = theme.after
    ? phoneLabel
      ? "flex items-center gap-4 border-b border-line py-4"
      : "flex flex-col gap-1 border-b border-line py-4 sm:flex-row sm:items-center sm:gap-4"
    : phoneLabel
      ? "flex items-center gap-4 border-b border-line py-3.5 sm:items-baseline"
      : "flex flex-col gap-1 border-b border-line py-3.5 sm:flex-row sm:items-baseline sm:gap-4";
  const desktopWidth = theme.after ? labelWidths[labelWidth] : "sm:w-35";
  const width = phoneLabel ? `${phoneLabelWidths[phoneLabel]} shrink-0 ${desktopWidth}` : `${desktopWidth} sm:shrink-0`;
  const label = uppercase ? `${width} uppercase` : width;

  return (
    <dl className="flex flex-col">
      {items.map(({ label: name, value, meta, href }) => (
        <div key={`${name}-${value}`} className={row}>
          <dt className={`font-mono text-label text-muted ${label}`}>{name}</dt>
          <dd className="flex-1 text-row text-pretty">{value}</dd>
          {meta && (
            <dd className="text-small text-muted">
              {href ? (
                <a
                  href={href}
                  {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                  className="transition-colors hover:text-foreground"
                >
                  {meta}
                </a>
              ) : (
                meta
              )}
            </dd>
          )}
        </div>
      ))}
    </dl>
  );
}
