import { sectionHeadingId, type SectionProps } from "@/components/layout/types";
import { TextLink } from "@/components/ui/text-link";

/** One column: a rule, then the title and its action in a row above the content. */
export function ColumnSection({ title, action, aside, home = false, children }: SectionProps) {
  const headingId = sectionHeadingId(title);

  return (
    <section
      aria-labelledby={headingId}
      className={`flex flex-col gap-6 border-t border-line ${home ? "pt-6 sm:pt-5" : "pt-5"}`}
    >
      <div className="flex items-center justify-between gap-4">
        <h2
          id={headingId}
          data-mixed={home ? "" : undefined}
          className={
            home
              ? "text-title font-medium sm:font-mono sm:text-label sm:font-normal sm:tracking-section sm:uppercase"
              : "font-mono text-label tracking-section uppercase"
          }
        >
          {title}
        </h2>
        {action && (
          <span className={`text-small ${action.mobileLabel ? "hidden sm:inline" : ""}`}>
            <TextLink href={action.href}>{action.label}</TextLink>
          </span>
        )}
        {aside}
      </div>
      {children}
      {action?.mobileLabel && (
        <p className={`flex items-center text-small sm:hidden ${home ? "min-h-13" : "min-h-11"}`}>
          <TextLink href={action.href}>{action.mobileLabel}</TextLink>
        </p>
      )}
    </section>
  );
}
