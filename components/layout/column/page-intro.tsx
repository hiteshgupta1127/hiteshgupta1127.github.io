import type { PageIntroProps } from "@/components/layout/types";
import { Eyebrow } from "@/components/ui/eyebrow";
import { TextLink } from "@/components/ui/text-link";

const titleStyles = {
  sans: "text-page-sm font-light sm:text-page",
  serif: "text-essay-sm font-light text-pretty sm:text-essay",
  display: "text-display-sm font-light sm:text-display",
  /** The one-page site's 404, as it launched. */
  legacy: "text-display-sm font-light sm:text-page",
  name: "text-page-sm font-light sm:text-page",
} as const;

export function ColumnPageIntro({ title, eyebrow, accent, back, titleStyle = "sans", gap = "gap-6", children }: PageIntroProps) {
  return (
    <header className={`flex flex-col ${gap}`}>
      {back && (
        <p className="text-small">
          <TextLink href={back.href}>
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
