import { PageIntro } from "@/components/ui/page-intro";
import { PageStack } from "@/components/ui/page-stack";
import { Section } from "@/components/ui/section";
import { PostList } from "@/components/writing/post-list";
import { postsByYear } from "@/content/posts";
import { pageMetadata } from "@/content/seo";
import { requireFullSite } from "@/lib/theme";

const intro = "Occasional essays on backend systems, AWS and building with LLMs.";

export const metadata = pageMetadata({ path: "/writing", title: "Writing", description: intro });

export default function WritingPage() {
  requireFullSite();
  return (
    <PageStack>
      <PageIntro eyebrow="Writing" title="Writing" accent="Notes from production." gap="gap-5">
        <p className="max-w-lead text-body text-pretty sm:text-body-lg">{intro}</p>
      </PageIntro>
      {postsByYear().map(([year, posts]) => (
        <Section key={year} title={year}>
          <PostList posts={posts} />
        </Section>
      ))}
    </PageStack>
  );
}
