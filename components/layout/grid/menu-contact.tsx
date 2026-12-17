import { AppLink } from "@/components/ui/app-link";
import { ButtonLink } from "@/components/ui/button-link";
import { profile } from "@/content/profile";

/** Follows the links under a rule. */
export function GridMenuContact() {
  return (
    <div className="flex flex-col gap-12 border-t border-line pt-12">
      <div className="flex items-center justify-between gap-2">
        <ButtonLink variant="solid" href={`mailto:${profile.email}`}>
          Email me
        </ButtonLink>
        <ul className="flex gap-6 text-small text-muted">
          <li>
            <AppLink href={profile.links.github} className="-my-3 flex min-h-11 items-center">
              GitHub
            </AppLink>
          </li>
          <li>
            <AppLink href={profile.links.linkedin} className="-my-3 flex min-h-11 items-center">
              LinkedIn
            </AppLink>
          </li>
        </ul>
      </div>
    </div>
  );
}
