import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/button-link";
import { PageIntro } from "@/components/ui/page-intro";
import { theme } from "@/lib/theme";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  if (!theme.fullSite) {
    return (
      <PageIntro
        eyebrow="Error 404"
        title="Page not found."
        accent="it may have moved, or never existed."
        titleStyle="legacy"
      >
        <div className="pt-4">
          <ButtonLink href="/">← Back home</ButtonLink>
        </div>
      </PageIntro>
    );
  }

  return (
    <div className={theme.grid ? "pt-20" : "pt-16"}>
      <PageIntro
        eyebrow="Error 404"
        title="Page not found."
        accent="It may have moved, or never existed."
        titleStyle="display"
        gap="gap-5"
      >
        <div className="pt-4">
          <ButtonLink href="/">← Back home</ButtonLink>
        </div>
      </PageIntro>
    </div>
  );
}
