import { PageIntro, Section } from "@/components/layout";
import { PageStack } from "@/components/ui/page-stack";
import { recommendations } from "@/content/recommendations";
import { pageMetadata } from "@/content/seo";
import { byLayout, requireFullSite } from "@/lib/theme";

const intro = "A few notes from managers and teammates. Full versions are on LinkedIn.";

export const metadata = pageMetadata({ path: "/recommendations", title: "Recommendations", description: intro });

const layoutStyles = byLayout({
  column: { list: "max-w-reading pt-2", quote: "gap-3 pl-5" },
  grid: { list: "pt-2 lg:pt-0", quote: "gap-4 pl-6" },
});

export default function RecommendationsPage() {
  requireFullSite();
  return (
    <PageStack>
      <PageIntro eyebrow="Recommendations" title="In their words." accent="People I've built things with.">
        <p className="max-w-lead text-body text-pretty sm:text-body-lg">{intro}</p>
      </PageIntro>
      <Section title="From LinkedIn">
        <ul className={`flex flex-col gap-8 ${layoutStyles.list}`}>
          {recommendations.map(({ quote, name, role }) => (
            <li key={quote}>
              <figure
                className={`flex flex-col border-l border-line-strong py-1 ${layoutStyles.quote}`}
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
