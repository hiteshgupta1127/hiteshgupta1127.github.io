import { TextLink } from "@/components/ui/text-link";
import { theme } from "@/lib/theme";

type SectionProps = {
  title: string;
  /** With `mobileLabel`, phones get the link under the content instead of in the header. */
  action?: { href: string; label: string; mobileLabel?: string };
  /** Anything else for the right side of the header, such as a button. */
  aside?: React.ReactNode;
  /** Review redesign: one line under the title. */
  description?: string;
  children: React.ReactNode;
};

export function Section({ title, action, aside, description, children }: SectionProps) {
  const headingId = `section-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  if (theme.review) {
    return (
      <section aria-labelledby={headingId} className="flex flex-col gap-6 border-t border-line py-12 sm:py-16 lg:flex-row">
        <div className="flex flex-col gap-2 lg:w-96 lg:shrink-0">
          <h2 id={headingId} className="text-section-sm font-medium sm:text-review-heading">
            {title}
          </h2>
          {description && <p className="text-copy text-pretty text-muted">{description}</p>}
          {action && (
            <span className="flex min-h-11 items-center text-small">
              <TextLink href={action.href}>{action.label}</TextLink>
            </span>
          )}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-4">{children}</div>
      </section>
    );
  }

  if (theme.after) {
    return (
      <section aria-labelledby={headingId} className="flex flex-col gap-6 border-t border-line pt-6 lg:flex-row">
        <div className="flex flex-col gap-2 lg:w-96 lg:shrink-0">
          <h2 id={headingId} className="text-section-sm font-medium sm:text-section">
            {title}
          </h2>
          {action && (
            <span className={`text-small ${action.mobileLabel ? "hidden sm:inline" : ""}`}>
              <TextLink href={action.href}>{action.label}</TextLink>
            </span>
          )}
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

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-6 border-t border-line pt-5">
      <div className="flex items-center justify-between gap-4">
        <h2 id={headingId} className="font-mono text-label tracking-section uppercase">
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
        <p className="flex min-h-11 items-center text-small sm:hidden">
          <TextLink href={action.href}>{action.mobileLabel}</TextLink>
        </p>
      )}
    </section>
  );
}
