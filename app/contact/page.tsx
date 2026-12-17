import { PageIntro, Section } from "@/components/layout";
import { ButtonLink, ButtonRow } from "@/components/ui/button-link";
import { LinkList } from "@/components/ui/link-list";
import { PageStack } from "@/components/ui/page-stack";
import { profile } from "@/content/profile";
import { pageMetadata } from "@/content/seo";
import { byLayout, requireFullSite } from "@/lib/theme";

const intro =
  "Open to backend and AI engineering roles, and the occasional contract. Email is the fastest way to reach me.";

export const metadata = pageMetadata({ path: "/contact", title: "Contact", description: intro });

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "GitHub", value: profile.links.github.replace("https://", ""), href: profile.links.github },
  { label: "LinkedIn", value: profile.links.linkedin.replace("https://www.", ""), href: profile.links.linkedin },
  { label: "Resume", value: "Experience, skills and education", href: "/resume" },
];

const buttonSpacing = byLayout({ column: "", grid: "pt-2" });

export default function ContactPage() {
  requireFullSite();
  return (
    <PageStack>
      <PageIntro eyebrow="Contact" title="Say hello." accent="I usually reply within a day.">
        <p className="max-w-lead text-body text-pretty sm:text-body-lg">{intro}</p>
      </PageIntro>
      <Section title="Elsewhere">
        <LinkList items={channels} />
        <div className={buttonSpacing}>
          <ButtonRow>
            <ButtonLink variant="solid" href={`mailto:${profile.email}`}>
              Email me
            </ButtonLink>
            <ButtonLink href="/resume">View resume</ButtonLink>
          </ButtonRow>
        </div>
      </Section>
    </PageStack>
  );
}
