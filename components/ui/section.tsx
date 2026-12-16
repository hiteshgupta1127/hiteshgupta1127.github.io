import { TextLink } from "@/components/ui/text-link";
import { theme } from "@/lib/theme";

type SectionProps = {
  title: string;
  /** With `mobileLabel`, phones get the link under the content instead of in the header. */
  action?: { href: string; label: string; mobileLabel?: string };
  /** Anything else for the right side of the header, such as a button. */
  aside?: React.ReactNode;
  /** The home page: phones get the larger sans title in both layouts. */
  home?: boolean;
  children: React.ReactNode;
};

export function Section({ title, action, aside, home = false, children }: SectionProps) {
  const headingId = `section-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  if (theme.grid) {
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
