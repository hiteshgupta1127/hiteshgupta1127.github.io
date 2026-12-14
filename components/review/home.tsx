import { AppLink } from "@/components/ui/app-link";
import { ButtonLink } from "@/components/ui/button-link";
import { Section } from "@/components/ui/section";
import { posts } from "@/content/posts";
import { profile } from "@/content/profile";
import { featuredProjects, type Project } from "@/content/projects";
import { formatMonthYear } from "@/lib/format";

const contactLinks = [
  { href: profile.links.github, label: "GitHub ↗" },
  { href: profile.links.linkedin, label: "LinkedIn ↗" },
];

/** Review redesign hero: the pitch on the left, a card of measured results beside it (below on phones). */
function Hero() {
  return (
    <header className="flex flex-col gap-8 py-12 sm:py-24 lg:flex-row lg:items-start lg:justify-between lg:gap-6">
      <div className="flex flex-col gap-4 lg:w-172.5">
        <p className="font-mono text-label tracking-eyebrow text-muted uppercase">
          {profile.availability}
        </p>
        <h1 className="text-review-display-sm font-semibold sm:text-review-display">{profile.name}</h1>
        <p className="review-sub text-section-sm sm:text-review-heading">{profile.roleReview}</p>
        <p className="text-review-body text-pretty text-muted">{profile.pitchReview}</p>
        <div className="flex flex-col gap-2 pt-4 sm:flex-row">
          <ButtonLink variant="solid" href="/projects">
            View projects
          </ButtonLink>
          <ButtonLink href="/resume">View résumé</ButtonLink>
          <ButtonLink href={`mailto:${profile.email}`}>Email me</ButtonLink>
        </div>
        <ul aria-label="Contact" className="flex gap-6 text-small">
          {contactLinks.map(({ href, label }) => (
            <li key={label}>
              <AppLink
                href={href}
                className="flex min-h-11 items-center underline underline-offset-4 transition-colors hover:text-muted"
              >
                {label}
              </AppLink>
            </li>
          ))}
        </ul>
      </div>
      <section
        aria-labelledby="results-title"
        className="flex flex-col gap-4 rounded-card border border-line bg-surface p-6 lg:w-96 lg:shrink-0"
      >
        <h2 id="results-title" className="font-mono text-label tracking-eyebrow text-muted uppercase">
          Measured results
        </h2>
        <ul className="flex flex-col gap-4">
          {featuredProjects.map(
            ({ slug, name, headline }) =>
              headline && (
                <li key={slug} className="flex items-center gap-4 border-t border-line pt-4">
                  <span className="review-display w-22 shrink-0 text-figure font-semibold sm:w-26">{headline.value}</span>
                  <span className="flex flex-col gap-1 text-small leading-normal">
                    <span>{headline.label}</span>
                    <span className="text-muted">{name}</span>
                  </span>
                </li>
              ),
          )}
        </ul>
      </section>
    </header>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const { headline, review } = project;
  return (
    <AppLink
      href={`/projects/${project.slug}`}
      className="flex flex-col gap-3 rounded-card border border-line bg-surface p-6 pb-4 transition-colors hover:border-line-strong sm:p-8 sm:pb-6"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-subheading-sm font-semibold sm:text-section-sm">{project.name}</h3>
        <span className="font-mono text-caption text-muted">{project.year}</span>
      </div>
      <p className="text-copy text-pretty sm:text-review-body">{review?.summary ?? project.summary}</p>
      {headline && (
        <p className="flex items-end gap-2">
          <span className="review-display text-figure font-semibold">{headline.value}</span>
          <span className="text-small leading-normal text-muted">{headline.label}</span>
        </p>
      )}
      <p className="font-mono text-caption text-muted">{review?.meta ?? project.stack.join(", ")}</p>
      <span className="flex h-11 items-center text-small font-medium">Read case study →</span>
    </AppLink>
  );
}

export function ReviewHome() {
  return (
    <>
      <Hero />
      <Section
        title="Selected work"
        description="Three systems, what each one solves, and the result."
        action={{ href: "/projects", label: "All projects" }}
      >
        <ul className="flex flex-col gap-4">
          {featuredProjects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Section>
      <Section
        title="Writing"
        description="Notes on payments, retrieval and reliability."
        action={{ href: "/writing", label: "All writing" }}
      >
        <ul>
          {posts.slice(0, 4).map((post) => (
            <li key={post.slug} className="border-b border-line">
              <AppLink
                href={`/writing/${post.slug}`}
                className="flex flex-col gap-1 py-4 transition-colors hover:text-muted sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <span className="text-copy">{post.title}</span>
                <span className="shrink-0 font-mono text-caption text-muted">{formatMonthYear(post.date)}</span>
              </AppLink>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Get in touch">
        <p className="max-w-measure text-review-lead text-pretty">
          Open to backend and AI engineering roles. Email is the fastest way to reach me.
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <ButtonLink variant="solid" href={`mailto:${profile.email}`}>
            Email me
          </ButtonLink>
          <ButtonLink href="/resume">View résumé</ButtonLink>
        </div>
      </Section>
    </>
  );
}
