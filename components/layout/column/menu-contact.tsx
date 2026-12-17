import { AppLink } from "@/components/ui/app-link";
import { ButtonLink } from "@/components/ui/button-link";
import { profile } from "@/content/profile";

/** Pinned to the bottom of the phone menu. */
export function ColumnMenuContact() {
  return (
    <div className="mt-auto flex items-center justify-between gap-2 pt-10">
      <ButtonLink variant="solid" href={`mailto:${profile.email}`}>
        Email me
      </ButtonLink>
      <ul className="flex gap-5 text-small text-muted">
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
  );
}
