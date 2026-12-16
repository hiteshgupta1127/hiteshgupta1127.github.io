import { AppLink } from "@/components/ui/app-link";
import { ButtonLink, ButtonRow } from "@/components/ui/button-link";
import { profile } from "@/content/profile";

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

const contactLinksGrid = [
  { href: `mailto:${profile.email}`, label: "Email" },
  { href: profile.links.github, label: "GitHub ↗" },
  { href: profile.links.linkedin, label: "LinkedIn ↗" },
];

/** Grid hero: the pitch in the left column; the right stays open for the project list below. */
export function IntroGrid({ roomy = false }: { roomy?: boolean }) {
  const [role, skills] = profile.taglineGrid.split(": ");
  return (
    <header className={`flex flex-col gap-6 pt-4 sm:gap-8 ${roomy ? "sm:pt-16" : ""}`}>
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
        {contactLinksGrid.map(({ href, label }) => (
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
    </header>
  );
}

/** The full site's hero: work first, then the quieter ways to get in touch. `roomy`: extra space above, for the gradient hero. */
export function Intro({ roomy = false }: { roomy?: boolean }) {
  const [role, skills] = profile.taglineGrid.split(": ");
  return (
    <header className={`flex flex-col gap-6 pt-4 sm:gap-7 ${roomy ? "sm:pt-14" : ""}`}>
      <p className="font-mono text-label leading-normal tracking-eyebrow text-muted uppercase">
        {profile.availability}
      </p>
      <hgroup className="flex flex-col gap-4 sm:gap-3">
        <h1 className="text-display-sm font-light sm:text-display">{profile.name}</h1>
        <p data-accent data-hero-accent className="font-serif text-accent-sm text-muted italic sm:text-accent">
          {role}:<br className="sm:hidden" /> {skills}.
        </p>
      </hgroup>

      <p className="max-w-lead text-body text-pretty sm:text-body-lg">{profile.pitch}</p>

      <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:gap-3 sm:pt-3">
        <ButtonLink variant="solid" href="/projects" className="max-sm:h-12">
          View projects
        </ButtonLink>
        <ButtonLink href="/resume" className="max-sm:h-12">
          Résumé
        </ButtonLink>
      </div>

      <ul aria-label="Contact" className="flex flex-wrap gap-6 text-small text-muted">
        {contactLinksGrid.map(({ href, label }) => (
          <li key={label}>
            <AppLink
              href={href}
              className="flex min-h-11 items-center underline underline-offset-4 transition-colors hover:text-foreground sm:min-h-0"
            >
              {label}
            </AppLink>
          </li>
        ))}
      </ul>
    </header>
  );
}
