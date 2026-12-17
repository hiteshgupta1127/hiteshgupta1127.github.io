import { sectionHeadingId, type SectionProps } from "@/components/layout/types";
import { TextLink } from "@/components/ui/text-link";

/** Grid: the title and its action sit in a left column, the content beside them. */
export function GridSection({ title, action, aside, home = false, children }: SectionProps) {
  const headingId = sectionHeadingId(title);

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-6 border-t border-line pt-6 lg:flex-row">
      <div className="flex flex-col gap-2 lg:w-96 lg:shrink-0">
        <h2 id={headingId} className={`font-medium sm:text-section ${home ? "text-title" : "text-section-sm"}`}>
          {title}
        </h2>
        {action && (
          <span className={`text-small ${action.mobileLabel ? "hidden sm:inline" : ""}`}>
            <TextLink href={action.href}>{action.label}</TextLink>
          </span>
        )}
        {aside}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-6">
        {children}
        {action?.mobileLabel && (
          <p className="flex min-h-13 items-center text-small sm:hidden">
            <TextLink href={action.href}>{action.mobileLabel}</TextLink>
          </p>
        )}
      </div>
    </section>
  );
}
