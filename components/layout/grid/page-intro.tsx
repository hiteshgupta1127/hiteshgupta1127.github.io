import type { PageIntroProps } from "@/components/layout/types";
import { Eyebrow } from "@/components/ui/eyebrow";
import { TextLink } from "@/components/ui/text-link";

const titleStyles = {
  sans: "text-title-page-sm font-light sm:text-title-page",
  /** Reserves three lines, so the text below starts at the same height for any title length. */
  serif: "text-essay-sm font-light text-pretty sm:text-essay lg:max-w-measure lg:min-h-[3lh] lg:flex-1",
  /** The 404: a regular page title on phones, the display size from 640px up. */
  display: "text-title-page-sm font-light sm:text-display",
  legacy: "text-display-sm font-light sm:text-page",
  /** The resume's name: larger than other page titles on phones. */
  name: "text-page-sm font-light sm:text-title-page",
} as const;

/** Grid: serif titles sit in the content column, beside the back link and eyebrow. */
export function GridPageIntro({ title, eyebrow, accent, back, titleStyle = "sans", gap = "gap-6", children }: PageIntroProps) {
  const backLink = back && (
    <p className="text-small">
      <TextLink href={back.href}>
        {back.label}
      </TextLink>
    </p>
  );

  if (titleStyle === "serif") {
    return (
      <header className={`flex flex-col lg:flex-row lg:gap-6 ${gap}`}>
        <div className={`flex flex-col lg:w-96 lg:shrink-0 lg:gap-4 ${gap}`}>
          {backLink}
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        </div>
        <h1 className={titleStyles.serif}>{title}</h1>
        {children}
      </header>
    );
  }

  return (
    <header className="flex flex-col gap-6">
      {backLink}
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <div className="flex flex-col gap-4">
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
