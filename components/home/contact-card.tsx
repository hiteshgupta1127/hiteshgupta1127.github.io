import { ButtonLink } from "@/components/ui/button-link";
import { profile } from "@/content/profile";
import { theme } from "@/lib/theme";

export function ContactCard() {
  if (theme.after) {
    return (
      <section
        aria-labelledby="contact-card-title"
        className="flex flex-col gap-4 rounded-feature border border-line bg-glow p-6 sm:p-12 lg:pl-column"
      >
        <h2 id="contact-card-title" className="text-callout font-light">
          Let&apos;s build something reliable.
        </h2>
        <p className="text-copy text-pretty">
          Open to backend and AI engineering roles. Email is the fastest way to reach me.
        </p>
        <div className="pt-2">
          <ButtonLink variant="solid" href={`mailto:${profile.email}`}>
            Email me
          </ButtonLink>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="contact-card-title"
      className="flex flex-col gap-3.5 rounded-feature border border-line bg-glow p-6 sm:p-10"
    >
      <h2 id="contact-card-title" className="text-callout font-light">
        Let&apos;s build something reliable.
      </h2>
      <p className="text-secondary text-pretty">
        Open to backend and AI engineering roles. Email is the fastest way to reach me.
      </p>
      <div className="pt-2">
        <ButtonLink variant="solid" href={`mailto:${profile.email}`}>
          Email me
        </ButtonLink>
      </div>
    </section>
  );
}
