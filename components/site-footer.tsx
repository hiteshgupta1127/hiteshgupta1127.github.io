import { AppLink } from "@/components/ui/app-link";
import { secondaryNav } from "@/content/navigation";
import { profile } from "@/content/profile";
import { byLayout, theme } from "@/lib/theme";

const elsewhere = [
  { href: profile.links.github, label: "GitHub" },
  { href: profile.links.linkedin, label: "LinkedIn" },
  { href: `mailto:${profile.email}`, label: "Email" },
];

const layoutStyles = byLayout({
  column: {
    footer:
      "mt-section-mobile flex flex-col gap-3 max-sm:[body:has([data-home])_&]:gap-4 max-sm:[body:has([data-home])_&]:pb-12 border-t border-line pt-6 pb-10 text-small text-muted sm:mt-section sm:flex-row sm:items-center sm:justify-between sm:pb-16",
    groups: "flex flex-col gap-2 sm:flex-row sm:gap-8",
    list: "gap-x-5 gap-y-2",
    link: "transition-colors hover:text-foreground max-sm:[body:has([data-home])_&]:flex max-sm:[body:has([data-home])_&]:min-h-11 max-sm:[body:has([data-home])_&]:items-center",
  },
  grid: {
    footer:
      "flex flex-col gap-4 border-t border-line pt-6 text-small text-muted lg:flex-row lg:items-center lg:justify-between",
    groups: "flex flex-col gap-y-2 sm:flex-row sm:gap-x-8 sm:gap-y-0",
    list: "gap-x-6",
    link: "flex min-h-11 items-center underline underline-offset-4 transition-colors hover:text-foreground",
  },
});

function FooterLinks({ label, links }: { label: string; links: readonly { href: string; label: string }[] }) {
  return (
    <ul aria-label={label} className={`flex flex-wrap ${layoutStyles.list}`}>
      {links.map(({ href, label: text }) => (
        <li key={href}>
          <AppLink href={href} className={layoutStyles.link}>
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

  return (
    <footer className={layoutStyles.footer}>
      <p>
        &copy; {profile.copyrightYear} {profile.name}
      </p>
      <div className={layoutStyles.groups}>
        <FooterLinks label="More pages" links={secondaryNav} />
        <FooterLinks label="Elsewhere" links={elsewhere} />
      </div>
    </footer>
  );
}
