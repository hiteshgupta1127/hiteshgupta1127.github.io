import { Portrait } from "@/components/about/portrait";
import { DetailList } from "@/components/ui/detail-list";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PageIntro } from "@/components/ui/page-intro";
import { PageStack } from "@/components/ui/page-stack";
import { Quote } from "@/components/ui/quote";
import { Section } from "@/components/ui/section";
import { about, aboutNow, aboutStack } from "@/content/about";
import { jobs } from "@/content/experience";
import { pageMetadata } from "@/content/seo";
import { requireFullSite, theme } from "@/lib/theme";

export const metadata = pageMetadata({ path: "/about", title: "About", description: about.intro });

const experience = jobs.map(({ period, role, company }) => ({ label: period, value: role, meta: company }));

export default function AboutPage() {
  requireFullSite();
  return (
    <PageStack>
      {theme.after ? (
        <header className="flex flex-col gap-8 pt-4">
          <Portrait />
          <Eyebrow>About</Eyebrow>
          <h1 className="text-title-page-sm font-light sm:text-title-page">{about.headline}</h1>
          <p className="max-w-lead text-body text-pretty sm:text-body-lg">{about.intro}</p>
          <Quote>{about.quote}</Quote>
        </header>
      ) : (
        <div className="flex flex-col gap-7">
          <Portrait />
          <PageIntro eyebrow="About" title={about.headline} gap="gap-7">
            <p className="max-w-lead text-body text-pretty sm:text-body-lg">{about.intro}</p>
            <Quote>{about.quote}</Quote>
          </PageIntro>
        </div>
      )}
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
