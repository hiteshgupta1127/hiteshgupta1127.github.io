import { ButtonLink } from "@/components/ui/button-link";
import { profile } from "@/content/profile";
import { byLayout } from "@/lib/theme";

const layoutStyles = byLayout({
  column: { card: "gap-3.5 sm:p-10", copy: "text-secondary" },
  grid: { card: "gap-4 sm:p-12 lg:pl-column", copy: "text-copy" },
});

export function ContactCard() {
  return (
    <section
      aria-labelledby="contact-card-title"
      className={`flex flex-col rounded-feature border border-line bg-glow p-6 ${layoutStyles.card}`}
    >
      <h2 id="contact-card-title" className="text-callout font-light">
        Let&apos;s build something reliable.
      </h2>
      <p className={`text-pretty ${layoutStyles.copy}`}>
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
