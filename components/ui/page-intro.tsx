import { Eyebrow } from "@/components/ui/eyebrow";
import { TextLink } from "@/components/ui/text-link";
import { theme } from "@/lib/theme";

const titleStyles = {
  sans: "text-page-sm font-light sm:text-page",
  serif: "text-essay-sm font-light text-pretty sm:text-essay",
  display: "text-display-sm font-light sm:text-display",
  /** The one-page site's 404, as it launched. */
  legacy: "text-display-sm font-light sm:text-page",
  name: "text-page-sm font-light sm:text-page",
} as const;

/** Grid layout sizes; serif titles sit in the content column, beside the back link and eyebrow. */
const gridTitleStyles = {
  sans: "text-title-page-sm font-light sm:text-title-page",
  serif: "text-essay-sm font-light text-pretty sm:text-essay lg:flex-1",
  display: "text-display-sm font-light sm:text-display",
  legacy: "text-display-sm font-light sm:text-page",
  /** The résumé's name: larger than other page titles on phones. */
  name: "text-page-sm font-light sm:text-title-page",
} as const;

type PageIntroProps = {
  title: string;
  eyebrow?: string;
  accent?: string;
  back?: { href: string; label: string };
  titleStyle?: keyof typeof titleStyles;
  /** Gap between the intro's parts; the 404 page is tighter. */
  gap?: "gap-4" | "gap-5" | "gap-6" | "gap-7";
  children?: React.ReactNode;
};

export function PageIntro({
  title,
  eyebrow,
  accent,
  back,
  titleStyle = "sans",
  gap = "gap-6",
  children,
}: PageIntroProps) {
  if (theme.grid) {
    const backLink = back && (
      <p className="text-small">
        <TextLink href={back.href} direction="back">
          {back.label}
        </TextLink>
      </p>
    );

    if (titleStyle === "serif") {
      return (
        <header className={`flex flex-col pt-4 lg:flex-row lg:gap-6 ${gap}`}>
          <div className={`flex flex-col lg:w-96 lg:shrink-0 lg:gap-4 ${gap}`}>
            {backLink}
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          </div>
          <h1 className={gridTitleStyles.serif}>{title}</h1>
          {children}
        </header>
      );
    }

    return (
      <header className="flex flex-col gap-6 pt-4">
        {backLink}
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <div className="flex flex-col gap-4">
          <h1 className={gridTitleStyles[titleStyle]}>{title}</h1>
          {accent && (
            <p data-accent className="font-serif text-accent-sm text-muted italic sm:text-accent">
              {accent}
            </p>
          )}
        </div>
        {children}
      </header>
    );
  }

  return (
    <header className={`flex flex-col pt-4 ${gap}`}>
      {back && (
        <p className="text-small">
          <TextLink href={back.href} direction="back">
            {back.label}
          </TextLink>
        </p>
      )}
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <div className="flex flex-col gap-3">
        <h1 className={titleStyles[titleStyle]}>{title}</h1>
        {accent && (
          <p data-accent className="font-serif text-accent-sm text-muted italic sm:text-accent">
            {accent}
          </p>
        )}
      </div>
      {children}
    </header>
  );
}
