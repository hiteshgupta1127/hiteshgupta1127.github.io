import { Suspense } from "react";

import { SiteNav, SiteNavLinks } from "@/components/site-nav";
import { AppLink } from "@/components/ui/app-link";
import { profile } from "@/content/profile";
import { theme } from "@/lib/theme";

export function SiteHeader() {
  if (theme.grid) {
    return (
      <header className="flex items-center justify-between gap-6 lg:min-h-12">
        <AppLink href="/" className="text-secondary">
          {profile.name}
        </AppLink>
        <Suspense fallback={<SiteNavLinks pathname="" strongOnHome={theme.heroAura} />}>
          <SiteNav strongOnHome={theme.heroAura} />
        </Suspense>
      </header>
    );
  }

  return (
    <header className="flex items-center justify-between gap-6 pt-6 sm:pt-10">
      <AppLink href="/" className="text-secondary">
        {profile.name}
      </AppLink>
      <Suspense fallback={<SiteNavLinks pathname="" strongOnHome={theme.heroAura} />}>
        <SiteNav strongOnHome={theme.heroAura} />
      </Suspense>
    </header>
  );
}
