import { AppLink } from "@/components/ui/app-link";
import { ButtonLink, ButtonRow } from "@/components/ui/button-link";
import { profile } from "@/content/profile";
import { featuredProjects } from "@/content/projects";

/** The one-page site's intro, as launched. */
export function OnePageIntro() {
  return (
    <header className="flex flex-col gap-7">
      <hgroup className="flex flex-col gap-3">
        <h1 className="text-display-sm font-light sm:text-display">{profile.name}</h1>
        <p className="font-serif text-accent-sm text-muted italic sm:text-accent-lg">{profile.role}.</p>
      </hgroup>

      <p className="max-w-lead text-body text-pretty sm:text-body-lg">{profile.bio}</p>

      <div className="pt-3">
        <ButtonRow>
          <ButtonLink variant="solid" href={`mailto:${profile.email}`}>
            Email me
          </ButtonLink>
          <ButtonLink href={profile.links.github}>GitHub</ButtonLink>
          <ButtonLink href={profile.links.linkedin}>LinkedIn</ButtonLink>
        </ButtonRow>
      </div>
    </header>
  );
}

const contactLinks = [
  { href: `mailto:${profile.email}`, label: "Email" },
  { href: profile.links.github, label: "GitHub" },
  { href: profile.links.linkedin, label: "LinkedIn" },
];

const contactLinksAfter = [
  { href: `mailto:${profile.email}`, label: "Email" },
  { href: profile.links.github, label: "GitHub ↗" },
  { href: profile.links.linkedin, label: "LinkedIn ↗" },
];

/** V3.2 After hero: the pitch on the left, a card of measured results on the right (below on smaller screens). */
export function IntroAfter({ roomy = false }: { roomy?: boolean }) {
  const [role, skills] = profile.taglineAfter.split(": ");
  return (
    <header
      className={`flex flex-col gap-6 pt-4 sm:gap-8 lg:flex-row lg:items-start lg:gap-6 ${roomy ? "sm:pt-16" : ""}`}
    >
      <div className="flex flex-col gap-6 sm:gap-8 lg:w-198 lg:shrink-0">
        <p className="font-mono text-label leading-normal tracking-eyebrow text-muted uppercase">
          {profile.availability}
        </p>
        <hgroup className="flex flex-col gap-4">
          <h1 className="text-display-sm font-light sm:text-display">{profile.name}</h1>
          <p className="font-serif text-accent-sm text-muted italic sm:text-accent">
            {role}:<br className="sm:hidden" /> {skills}.
          </p>
        </hgroup>
        <p className="max-w-lead text-body text-pretty sm:text-body-lg">{profile.pitch}</p>
        <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:gap-4 sm:pt-4">
          <ButtonLink variant="solid" href="/projects">
            View projects
          </ButtonLink>
          <ButtonLink href="/resume">Résumé</ButtonLink>
        </div>
        <ul aria-label="Contact" className="flex flex-wrap gap-6 text-small text-muted">
          {contactLinksAfter.map(({ href, label }) => (
            <li key={label}>
              <AppLink
                href={href}
                className="flex min-h-11 items-center underline underline-offset-4 transition-colors hover:text-foreground"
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
        <h2 id="results-title" className="font-mono text-label leading-normal tracking-eyebrow text-muted uppercase">
          Measured results
        </h2>
        <ul className="flex flex-col gap-4">
          {featuredProjects.map(
            ({ slug, name, headline }) =>
              headline && (
                <li key={slug} className="flex items-center gap-4">
                  <span className="w-24 shrink-0 text-figure font-medium">{headline.value}</span>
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

/** The full site's hero: work first, then the quieter ways to get in touch. */
/** `roomy`: extra space above, for the gradient hero. */
export function Intro({ roomy = false }: { roomy?: boolean }) {
  const [role, skills] = profile.tagline.split(": ");
  return (
    <header className={`flex flex-col gap-6 sm:gap-7 ${roomy ? "sm:pt-10" : ""}`}>
      <hgroup className="flex flex-col gap-3">
        <h1 className="text-display-sm font-light sm:text-display">{profile.name}</h1>
        <p className="font-serif text-accent-sm text-muted italic sm:text-accent">
          {role}:<br className="sm:hidden" /> {skills}.
        </p>
      </hgroup>

      <p className="max-w-lead text-body text-pretty sm:text-body-lg">{profile.pitch}</p>

      <div className="pt-2 sm:pt-3">
        <ButtonRow>
          <ButtonLink variant="solid" href="/projects">
            View projects
          </ButtonLink>
          <ButtonLink href="/resume">Résumé</ButtonLink>
        </ButtonRow>
      </div>

      <ul aria-label="Contact" className="flex flex-wrap gap-6 text-small text-muted">
        {contactLinks.map(({ href, label }) => (
          <li key={label}>
            <AppLink href={href} className="underline underline-offset-4 transition-colors hover:text-foreground">
              {label}
            </AppLink>
          </li>
        ))}
      </ul>
    </header>
  );
}
