import { PageIntro, Section } from "@/components/layout";
import { ProjectList } from "@/components/projects/project-card";
import { PageStack } from "@/components/ui/page-stack";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/content/seo";
import { requireFullSite } from "@/lib/theme";

const intro = "Two projects I built on my own: an AI on-call agent for Kubernetes and a sharded in-memory cache. Numbers are from my own test runs.";

export const metadata = pageMetadata({ path: "/projects", title: "Projects", description: intro });

export default function ProjectsPage() {
  requireFullSite();
  return (
    <PageStack>
      <PageIntro eyebrow="Projects" title="Things I've built." accent="and tested hard." gap="gap-5">
        <p className="max-w-lead text-body text-pretty sm:text-body-lg">{intro}</p>
      </PageIntro>
      <Section title="Featured">
        <ProjectList projects={projects} />
      </Section>
    </PageStack>
  );
}
