import { Suspense } from "react";

import { SiteNav, SiteNavLinks } from "@/components/site-nav";
import { AppLink } from "@/components/ui/app-link";
import { profile } from "@/content/profile";
import { theme } from "@/lib/theme";

export function SiteHeader() {
  if (theme.review) {
    return (
      <header className="flex items-center justify-between gap-6 border-b border-line py-4">
        <AppLink href="/" className="text-small font-medium">
          {profile.name}
        </AppLink>
        <Suspense fallback={<SiteNavLinks pathname="" after review />}>
          <SiteNav after review />
        </Suspense>
      </header>
    );
  }

  if (theme.after) {
    return (
      <header className="flex items-center justify-between gap-6 lg:min-h-12">
        <AppLink href="/" className="text-secondary">
          {profile.name}
        </AppLink>
        <Suspense fallback={<SiteNavLinks pathname="" strongOnHome={theme.heroAura} after />}>
          <SiteNav strongOnHome={theme.heroAura} after />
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
