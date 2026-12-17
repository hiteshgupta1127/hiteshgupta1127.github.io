import { PageIntro, Section } from "@/components/layout";
import { DetailList } from "@/components/ui/detail-list";
import { PageStack } from "@/components/ui/page-stack";
import { now } from "@/content/now";
import { pageMetadata } from "@/content/seo";
import { byLayout, requireFullSite } from "@/lib/theme";

const intro = "What has my attention right now, in plain words.";

export const metadata = pageMetadata({ path: "/now", title: "Now", description: intro });

const layoutStyles = byLayout({
  column: { name: "text-title", description: "text-secondary" },
  grid: { name: "text-card-sm sm:text-section-sm", description: "text-copy" },
});

export default function NowPage() {
  requireFullSite();
  const { building } = now;

  return (
    <PageStack>
      <PageIntro
        eyebrow={`Now · updated ${now.updated}`}
        title="What I'm doing now."
        accent="A page I keep honest, roughly monthly."
      >
        <p className="max-w-lead text-body text-pretty sm:text-body-lg">{intro}</p>
      </PageIntro>
      <Section title="Building">
        <div className="flex flex-col gap-2 rounded-card border border-line bg-surface p-6">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className={`font-medium ${layoutStyles.name}`}>
              {building.name}
            </h3>
            <span className="font-mono text-label text-muted uppercase">{building.status}</span>
          </div>
          <p className={`text-pretty ${layoutStyles.description}`}>{building.description}</p>
          <p className="font-mono text-label text-muted">{building.meta}</p>
        </div>
      </Section>
      <Section title="Learning">
        <DetailList items={now.learning} phoneLabel={25} uppercase labelWidth={25} />
      </Section>
      <Section title="Reading">
        <DetailList items={now.reading} uppercase labelWidth={25} />
      </Section>
      <Section title="Life">
        <p className="max-w-reading text-body text-pretty sm:text-body-lg">{now.life}</p>
      </Section>
    </PageStack>
  );
}
