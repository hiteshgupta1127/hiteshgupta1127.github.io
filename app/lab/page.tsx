import { CardGrid } from "@/components/ui/card-grid";
import { PageIntro } from "@/components/ui/page-intro";
import { PageStack } from "@/components/ui/page-stack";
import { Section } from "@/components/ui/section";
import { experiments } from "@/content/lab";
import { pageMetadata } from "@/content/seo";
import { requireFullSite } from "@/lib/theme";

const intro = "Prototypes and notebooks I build to understand something. Not production, not polished.";

export const metadata = pageMetadata({ path: "/lab", title: "Lab", description: intro });

export default function LabPage() {
  requireFullSite();
  return (
    <PageStack>
      <PageIntro eyebrow="Lab" title="Small experiments." accent="half-finished, honest, occasionally useful.">
        <p className="max-w-lead text-body text-pretty sm:text-body-lg">{intro}</p>
      </PageIntro>
      <Section title="Experiments">
        <CardGrid items={experiments} />
      </Section>
    </PageStack>
  );
}
