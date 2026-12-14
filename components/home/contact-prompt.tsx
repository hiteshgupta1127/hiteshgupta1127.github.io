import { ButtonLink, ButtonRow } from "@/components/ui/button-link";
import { profile } from "@/content/profile";
import { theme } from "@/lib/theme";

export function ContactPrompt() {
  if (theme.after) {
    return (
      <>
        <p className="max-w-reading text-copy text-pretty text-muted sm:text-body-lg">
          Open to backend and AI engineering roles. Email is the fastest way to reach me.
        </p>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
          <ButtonLink variant="solid" href={`mailto:${profile.email}`}>
            Email me
          </ButtonLink>
          <ButtonLink href="/resume">
            <span className="sm:hidden">Résumé</span>
            <span className="hidden sm:inline">View résumé</span>
          </ButtonLink>
        </div>
      </>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <p className="max-w-lead text-secondary text-pretty text-muted sm:text-body-lg">
        Open to backend and AI engineering roles. Email is the fastest way to reach me.
      </p>
      <ButtonRow>
        <ButtonLink variant="solid" href={`mailto:${profile.email}`}>
          Email me
        </ButtonLink>
        <ButtonLink href="/resume">
          <span className="sm:hidden">Résumé</span>
          <span className="hidden sm:inline">View résumé</span>
        </ButtonLink>
      </ButtonRow>
    </div>
  );
}
