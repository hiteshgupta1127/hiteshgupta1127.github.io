import { ContactCard } from "@/components/home/contact-card";
import { ContactPrompt } from "@/components/home/contact-prompt";
import { Intro, IntroAfter, OnePageIntro } from "@/components/home/intro";
import { ReviewHome } from "@/components/review/home";
import { ProjectList } from "@/components/projects/project-card";
import { JsonLd } from "@/components/seo/json-ld";
import { Aura } from "@/components/ui/aura";
import { PageStack } from "@/components/ui/page-stack";
import { Section } from "@/components/ui/section";
import { PostList } from "@/components/writing/post-list";
import { posts } from "@/content/posts";
import { profile } from "@/content/profile";
import { featuredProjects } from "@/content/projects";
import { pageMetadata } from "@/content/seo";
import { theme } from "@/lib/theme";

export const metadata = pageMetadata({ path: "/" });

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  description: profile.description,
  url: profile.url,
  email: `mailto:${profile.email}`,
  sameAs: [profile.links.github, profile.links.linkedin],
  knowsAbout: profile.skills,
};

export default function HomePage() {
  if (!theme.fullSite) {
    return (
      <>
        <JsonLd data={person} />
        <OnePageIntro />
      </>
    );
  }

  if (theme.review) {
    return (
      <>
        <JsonLd data={person} />
        <ReviewHome />
      </>
    );
  }

  return (
    <PageStack>
      <JsonLd data={person} />
      {theme.heroAura && <Aura />}
      {theme.after ? <IntroAfter roomy={theme.heroAura} /> : <Intro roomy={theme.heroAura} />}
      <Section title="Selected projects" action={{ href: "/projects", label: "View all", mobileLabel: "View all projects" }}>
        <ProjectList projects={featuredProjects} teaser />
      </Section>
      <Section title="Writing" action={{ href: "/writing", label: "View all", mobileLabel: "View all writing" }}>
        <PostList posts={posts.slice(0, 4)} hiddenOnPhone={[2]} />
      </Section>
      {theme.homeContact === "card" ? (
        <ContactCard />
      ) : (
        <Section title="Contact">
          <ContactPrompt />
        </Section>
      )}
    </PageStack>
  );
}
