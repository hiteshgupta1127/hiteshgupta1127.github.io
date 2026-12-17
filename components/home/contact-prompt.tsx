import { ButtonLink } from "@/components/ui/button-link";
import { profile } from "@/content/profile";

export function ContactPrompt() {
  return (
    <div className="flex flex-col gap-6">
      <h3 className="text-callout font-light">Let&apos;s build something reliable.</h3>
      <p className="max-w-lead text-copy text-pretty text-muted sm:text-body-lg">
        Open to backend and AI engineering roles. Email is the fastest way to reach me.
      </p>
      <div className="flex flex-col sm:flex-row">
        <ButtonLink variant="solid" href={`mailto:${profile.email}`} className="max-sm:h-12">
          Email me
        </ButtonLink>
      </div>
    </div>
  );
}
