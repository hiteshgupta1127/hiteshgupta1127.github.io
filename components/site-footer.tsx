import { AppLink } from "@/components/ui/app-link";
import { secondaryNav } from "@/content/navigation";
import { profile } from "@/content/profile";
import { theme } from "@/lib/theme";

const elsewhereGrid = [
  { href: profile.links.github, label: "GitHub ↗" },
  { href: profile.links.linkedin, label: "LinkedIn ↗" },
  { href: `mailto:${profile.email}`, label: "Email" },
];

function FooterLinksGrid({ label, links }: { label: string; links: readonly { href: string; label: string }[] }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-x-6">
      {links.map(({ href, label: text }) => (
        <li key={href}>
          <AppLink
            href={href}
            className="flex min-h-11 items-center underline underline-offset-4 transition-colors hover:text-foreground"
          >
            {text}
          </AppLink>
        </li>
      ))}
    </ul>
  );
}

function FooterLinks({ label, links }: { label: string; links: readonly { href: string; label: string }[] }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-x-5 gap-y-2">
      {links.map(({ href, label: text }) => (
        <li key={href}>
          <AppLink
            href={href}
            className="transition-colors hover:text-foreground max-sm:[body:has([data-home])_&]:flex max-sm:[body:has([data-home])_&]:min-h-11 max-sm:[body:has([data-home])_&]:items-center"
          >
            {text}
          </AppLink>
        </li>
      ))}
    </ul>
  );
}

export function SiteFooter() {
  if (!theme.fullSite) {
    return (
      <footer className="mt-24 border-t border-line pt-6 pb-10 text-caption text-muted sm:pb-16">
        <p>
          &copy; {profile.copyrightYear} {profile.name}
        </p>
      </footer>
    );
  }

  if (theme.grid) {
    return (
      <footer className="flex flex-col gap-4 border-t border-line pt-6 text-small text-muted sm:gap-3 lg:flex-row lg:items-center lg:justify-between">
        <p>
          &copy; {profile.copyrightYear} {profile.name}
        </p>
        <div className="flex flex-col gap-y-2 lg:flex-row lg:gap-x-8 lg:gap-y-0">
          <FooterLinksGrid label="More pages" links={secondaryNav} />
          <FooterLinksGrid label="Elsewhere" links={elsewhereGrid} />
        </div>
      </footer>
    );
  }

  return (
    <footer className="mt-section-mobile flex flex-col gap-3 max-sm:[body:has([data-home])_&]:gap-4 max-sm:[body:has([data-home])_&]:pb-12 border-t border-line pt-6 pb-10 text-small text-muted sm:mt-section sm:flex-row sm:items-center sm:justify-between sm:pb-16">
      <p>
        &copy; {profile.copyrightYear} {profile.name}
      </p>
      <div className="flex flex-col gap-2 sm:flex-row sm:gap-8">
        <FooterLinks label="More pages" links={secondaryNav} />
        <FooterLinks label="Elsewhere" links={elsewhereGrid} />
      </div>
    </footer>
  );
}
