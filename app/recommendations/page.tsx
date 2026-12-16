import { PageIntro } from "@/components/ui/page-intro";
import { PageStack } from "@/components/ui/page-stack";
import { Section } from "@/components/ui/section";
import { recommendations } from "@/content/recommendations";
import { pageMetadata } from "@/content/seo";
import { requireFullSite, theme } from "@/lib/theme";

const intro = "A few notes from managers and teammates. Full versions are on LinkedIn.";

export const metadata = pageMetadata({ path: "/recommendations", title: "Recommendations", description: intro });

export default function RecommendationsPage() {
  requireFullSite();
  return (
    <PageStack>
      <PageIntro eyebrow="Recommendations" title="In their words." accent="people I've built things with.">
        <p className="max-w-lead text-body text-pretty sm:text-body-lg">{intro}</p>
      </PageIntro>
      <Section title="From LinkedIn">
        <ul className={theme.grid ? "flex flex-col gap-8 pt-2 lg:pt-0" : "flex max-w-reading flex-col gap-8 pt-2"}>
          {recommendations.map(({ quote, name, role }) => (
            <li key={quote}>
              <figure
                className={`flex flex-col border-l border-line-strong py-1 ${theme.grid ? "gap-4 pl-6" : "gap-3 pl-5"}`}
              >
                <blockquote data-accent className="font-serif text-quote-sm text-pretty italic">
                  {quote}
                </blockquote>
                <figcaption className="text-small text-muted">
                  {name} · {role}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Section>
    </PageStack>
  );
}
