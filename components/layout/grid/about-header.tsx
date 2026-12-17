import { Portrait } from "@/components/about/portrait";
import type { AboutHeaderProps } from "@/components/layout/types";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Quote } from "@/components/ui/quote";

export function GridAboutHeader({ headline, intro, quote }: AboutHeaderProps) {
  return (
    <header className="flex flex-col gap-8">
      <Portrait />
      <Eyebrow>About</Eyebrow>
      <h1 className="text-title-page-sm font-light sm:text-title-page">{headline}</h1>
      <p className="max-w-lead text-body text-pretty sm:text-body-lg">{intro}</p>
      <Quote>{quote}</Quote>
    </header>
  );
}
