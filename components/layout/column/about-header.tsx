import { Portrait } from "@/components/about/portrait";
import { ColumnPageIntro } from "@/components/layout/column/page-intro";
import type { AboutHeaderProps } from "@/components/layout/types";
import { Quote } from "@/components/ui/quote";

export function ColumnAboutHeader({ headline, intro, quote }: AboutHeaderProps) {
  return (
    <div className="flex flex-col gap-7">
      <Portrait />
      <ColumnPageIntro eyebrow="About" title={headline} gap="gap-7">
        <p className="max-w-lead text-body text-pretty sm:text-body-lg">{intro}</p>
        <Quote>{quote}</Quote>
      </ColumnPageIntro>
    </div>
  );
}
