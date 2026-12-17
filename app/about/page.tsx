import { AboutHeader, Section } from "@/components/layout";
import { DetailList } from "@/components/ui/detail-list";
import { PageStack } from "@/components/ui/page-stack";
import { about, aboutNow, aboutStack } from "@/content/about";
import { jobs } from "@/content/experience";
import { pageMetadata } from "@/content/seo";
import { requireFullSite } from "@/lib/theme";

export const metadata = pageMetadata({ path: "/about", title: "About", description: about.intro });

const experience = jobs.map(({ period, role, company }) => ({ label: period, value: role, meta: company }));

export default function AboutPage() {
  requireFullSite();
  return (
    <PageStack>
      <AboutHeader headline={about.headline} intro={about.intro} quote={about.quote} />
      <Section title="Experience">
        <DetailList items={experience} />
      </Section>
      <Section title="Stack">
        <DetailList items={aboutStack} phoneLabel={24} />
      </Section>
      <Section title="Now">
        <DetailList items={aboutNow} phoneLabel={24} />
      </Section>
    </PageStack>
  );
}
