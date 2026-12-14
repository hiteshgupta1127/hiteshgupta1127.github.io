"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { ThemeToggle } from "@/components/theme-toggle";
import { AppLink } from "@/components/ui/app-link";
import { ButtonLink } from "@/components/ui/button-link";
import { menuMore, primaryNav } from "@/content/navigation";
import { profile } from "@/content/profile";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Full-screen menu for phones: big main links, a grid of the rest, and contact at the bottom. */
function MobileMenu({ pathname, onClose, after = false }: { pathname: string; onClose: () => void; after?: boolean }) {
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", closeOnEscape);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.documentElement.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div id="site-menu" className="fixed inset-0 z-50 overflow-y-auto bg-canvas px-6 sm:hidden">
      <div className={`flex min-h-full flex-col pt-6 ${after ? "gap-12 pb-12" : "gap-10 pb-10"}`}>
        <div className="flex items-center justify-between">
          <AppLink href="/" className="text-secondary" onClick={onClose}>
            {profile.name}
          </AppLink>
          <div className={`flex items-center gap-4 ${after ? "-my-2.5" : ""}`}>
            <ThemeToggle />
            <button type="button" onClick={onClose} className="min-h-11 cursor-pointer text-small text-foreground">
              Close
            </button>
          </div>
        </div>

        <nav aria-label="Main">
          <ul className="flex flex-col">
            {primaryNav.map(({ href, label }) => (
              <li key={href}>
                <AppLink
                  href={href}
                  onClick={onClose}
                  aria-current={isActive(pathname, href) ? "page" : undefined}
                  className={`flex items-center justify-between border-b border-line text-callout font-light ${after ? "py-2" : "py-3.5"}`}
                >
                  {label}
                  <span aria-hidden="true" className="text-body text-muted">
                    →
                  </span>
                </AppLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-3.5">
          <p className="font-mono text-label tracking-section uppercase">More</p>
          <ul aria-label="More pages" className="grid grid-cols-2 gap-y-3">
            {menuMore.map(({ href, label }) => (
              <li key={href}>
                <AppLink
                  href={href}
                  onClick={onClose}
                  aria-current={isActive(pathname, href) ? "page" : undefined}
                  className={`text-row transition-colors hover:text-foreground ${isActive(pathname, href) ? "text-foreground" : "text-muted"}`}
                >
                  {label}
                </AppLink>
              </li>
            ))}
          </ul>
        </div>

        {after ? (
          <div className="flex flex-col gap-12 border-t border-line pt-12">
            <div className="flex items-center justify-between gap-2">
              <ButtonLink variant="solid" href={`mailto:${profile.email}`}>
                Email me
              </ButtonLink>
              <ul className="flex gap-6 text-small text-muted">
                <li>
                  <AppLink href={profile.links.github}>GitHub ↗</AppLink>
                </li>
                <li>
                  <AppLink href={profile.links.linkedin}>LinkedIn ↗</AppLink>
                </li>
              </ul>
            </div>
          </div>
        ) : (
          <div className="mt-auto flex items-center justify-between gap-2 pt-10">
            <ButtonLink variant="solid" href={`mailto:${profile.email}`}>
              Email me
            </ButtonLink>
            <ul className="flex gap-5 text-small text-muted">
              <li>
                <AppLink href={profile.links.github}>GitHub</AppLink>
              </li>
              <li>
                <AppLink href={profile.links.linkedin}>LinkedIn</AppLink>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

type SiteNavProps = {
  /** Aura theme: links sit on the gradient on the home page, so they use full-strength text there. */
  strongOnHome?: boolean;
  /** V3.2 After: wider gaps, Résumé as an outlined pill on desktop, a larger toggle. */
  after?: boolean;
  /** Review redesign: the header sits in a bordered 80px row, so the toggle keeps its full size. */
  review?: boolean;
};

/** Pure markup; `pathname` is empty while the real path is unknown (prerender fallback). */
export function SiteNavLinks({
  pathname,
  strongOnHome = false,
  after = false,
  review = false,
}: SiteNavProps & { pathname: string }) {
  const idle = strongOnHome && pathname === "/" ? "text-foreground" : "text-muted";
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);

  // Close the menu after navigating.
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMenuOpen(false);
  }

  const pill =
    "lg:order-last lg:flex lg:h-12 lg:items-center lg:rounded-full lg:border lg:border-line-strong lg:px-6 lg:hover:bg-subtle";

  return (
    <>
      {after ? (
        <div className={`hidden items-center gap-4 sm:flex lg:gap-8 ${review ? "" : "-my-2 lg:my-0"}`}>
          <nav aria-label="Main">
            <ul className="flex items-center gap-4 lg:gap-8">
              {primaryNav.map(({ href, label }) => {
                const active = isActive(pathname, href);
                return (
                  <li key={href} className={href === "/resume" ? "lg:order-last" : undefined}>
                    <AppLink
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={`text-small underline-offset-4 transition-colors hover:text-foreground ${href === "/resume" ? pill : ""} ${active ? "text-foreground underline" : idle}`}
                    >
                      {label}
                    </AppLink>
                  </li>
                );
              })}
            </ul>
          </nav>
          <ThemeToggle large />
        </div>
      ) : (
        <div className="hidden items-center gap-7 sm:flex">
          <nav aria-label="Main">
            <ul className="flex items-center gap-7">
              {primaryNav.map(({ href, label }) => {
                const active = isActive(pathname, href);
                return (
                  <li key={href}>
                    <AppLink
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={`text-small underline-offset-4 transition-colors hover:text-foreground ${active ? "text-foreground underline" : idle}`}
                    >
                      {label}
                    </AppLink>
                  </li>
                );
              })}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      )}

      <div className={`flex items-center gap-4 sm:hidden ${after && !review ? "-my-2.5" : ""}`}>
        <ThemeToggle />
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen(true)}
          className="min-h-11 cursor-pointer text-small text-muted"
        >
          Menu
        </button>
      </div>

      {menuOpen && <MobileMenu pathname={pathname} onClose={() => setMenuOpen(false)} after={after} />}
    </>
  );
}

export function SiteNav(props: SiteNavProps) {
  return <SiteNavLinks pathname={usePathname()} {...props} />;
}
