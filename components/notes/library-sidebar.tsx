import { AppLink } from "@/components/ui/app-link";
import type { Library } from "@/content/notes";

/** The docs a long note belongs to; groups fold with <details>, so no script is needed. */
export function LibrarySidebar({ library, current }: { library: Library; current: string }) {
  return (
    <nav aria-label={`${library.name} docs`} className="flex flex-col gap-1.5 pt-6 pr-4 pb-10 pl-5">
      <div className="mb-2.5 flex items-center justify-between">
        <span className="flex items-center gap-2 text-small font-medium">
          <span aria-hidden="true" className="size-2 rounded-full bg-java" />
          {library.name}
        </span>
        <AppLink href="/notes" className="text-label text-muted transition-colors hover:text-foreground">
          All docs
        </AppLink>
      </div>

      {library.groups.map((group) => (
        <details key={group.title} open={!group.collapsed} className="group/docs">
          <summary className="flex cursor-pointer justify-between py-1.5 font-mono text-tiny text-muted uppercase">
            <span>
              <span aria-hidden="true" className="inline-block transition-transform group-open/docs:rotate-90">
                ›
              </span>{" "}
              {group.title}
            </span>
            <span>{group.items.length}</span>
          </summary>
          <ul className="flex flex-col gap-1.5 pt-1.5">
            {group.items.map((item) => {
              const open = item.chapters?.some((chapter) => chapter.slug === current);
              return (
                <li key={item.title}>
                  <p
                    className={`flex gap-2.5 rounded-row px-2 py-1.75 text-caption ${open ? "font-medium" : "text-muted"}`}
                  >
                    {item.number !== undefined && (
                      <span className="w-2 shrink-0 font-mono text-tiny leading-4 text-muted">{item.number}</span>
                    )}
                    {item.title}
                  </p>
                  {open && (
                    <ul className="flex flex-col gap-1.5 pt-1.5">
                      {item.chapters?.map((chapter) => {
                        const here = chapter.slug === current;
                        const style = `block rounded-row py-1.5 pr-2 pl-7 text-caption ${here ? "bg-subtle font-medium" : "text-muted"}`;
                        return (
                          <li key={chapter.title}>
                            {chapter.slug ? (
                              <AppLink
                                href={`/notes/${chapter.slug}`}
                                aria-current={here ? "page" : undefined}
                                className={style}
                              >
                                {chapter.title}
                              </AppLink>
                            ) : (
                              <span className={style}>{chapter.title}</span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </details>
      ))}
    </nav>
  );
}
