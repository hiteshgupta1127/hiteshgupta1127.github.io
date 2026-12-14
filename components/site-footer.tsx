import { AppLink } from "@/components/ui/app-link";
import { secondaryNav } from "@/content/navigation";
import { profile } from "@/content/profile";
import { theme } from "@/lib/theme";

const elsewhere = [
  { href: profile.links.github, label: "GitHub" },
  { href: profile.links.linkedin, label: "LinkedIn" },
  { href: `mailto:${profile.email}`, label: "Email" },
];

const elsewhereAfter = [
  { href: profile.links.github, label: "GitHub ↗" },
  { href: profile.links.linkedin, label: "LinkedIn ↗" },
  { href: `mailto:${profile.email}`, label: "Email" },
];

function FooterLinksAfter({ label, links }: { label: string; links: readonly { href: string; label: string }[] }) {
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
          <AppLink href={href} className="transition-colors hover:text-foreground">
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

  if (theme.review) {
    return (
      <footer className="flex flex-col gap-2 border-t border-line pt-6 pb-12 text-small text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; {profile.copyrightYear} {profile.name}
        </p>
        <FooterLinksAfter
          label="Elsewhere"
          links={[...elsewhereAfter.slice(2), ...elsewhereAfter.slice(0, 2), { href: "/resume", label: "Résumé" }]}
        />
      </footer>
    );
  }

  if (theme.after) {
    return (
      <footer className="flex flex-col gap-4 border-t border-line pt-6 text-small text-muted sm:gap-3 lg:flex-row lg:items-center lg:justify-between">
        <p>
          &copy; {profile.copyrightYear} {profile.name}
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2 sm:gap-x-8">
          <FooterLinksAfter label="More pages" links={secondaryNav} />
          <FooterLinksAfter label="Elsewhere" links={elsewhereAfter} />
        </div>
      </footer>
    );
  }

  return (
    <footer className="mt-section-mobile flex flex-col gap-3 border-t border-line pt-6 pb-10 text-small text-muted sm:mt-section sm:flex-row sm:items-center sm:justify-between sm:pb-16">
      <p>
        &copy; {profile.copyrightYear} {profile.name}
      </p>
      <div className="flex flex-col gap-2 sm:flex-row sm:gap-8">
        <FooterLinks label="More pages" links={secondaryNav} />
        <FooterLinks label="Elsewhere" links={elsewhere} />
      </div>
    </footer>
  );
}
