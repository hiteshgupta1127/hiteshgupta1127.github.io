"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { MenuContact } from "@/components/layout";
import { ThemeToggle } from "@/components/theme-toggle";
import { AppLink } from "@/components/ui/app-link";
import { menuMore, menuNav, primaryNav } from "@/content/navigation";
import { profile } from "@/content/profile";
import { byLayout } from "@/lib/theme";

const layoutStyles = byLayout({
  column: {
    wrap: "gap-7",
    list: "gap-7",
    link: "underline-offset-4",
    largeToggle: false,
    menu: "gap-10 pb-10",
    menuToggle: "",
    menuLink: "py-3.5",
  },
  grid: {
    wrap: "gap-4 lg:my-0 lg:gap-8",
    list: "gap-4 lg:gap-8",
    link: "",
    largeToggle: true,
    menu: "gap-12 pb-12",
    menuToggle: "-my-2.5",
    menuLink: "py-2",
  },
});

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Full-screen menu for phones: big main links, a grid of the rest, and contact at the bottom. */
function MobileMenu({ pathname, onClose }: { pathname: string; onClose: () => void }) {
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
      <div className={`flex min-h-full flex-col pt-6 ${layoutStyles.menu}`}>
        <div className="flex items-center justify-between">
          <AppLink href="/" className="text-secondary" onClick={onClose}>
            {profile.name}
          </AppLink>
          <div className={`flex items-center gap-4 ${layoutStyles.menuToggle}`}>
            <ThemeToggle />
            <button type="button" onClick={onClose} className="min-h-11 cursor-pointer text-small text-foreground">
              Close
            </button>
          </div>
        </div>

        <nav aria-label="Main">
          <ul className="flex flex-col">
            {menuNav.map(({ href, label }) => (
              <li key={href}>
                <AppLink
                  href={href}
                  onClick={onClose}
                  aria-current={isActive(pathname, href) ? "page" : undefined}
                  className={`flex items-center justify-between border-b border-line text-callout font-light ${layoutStyles.menuLink}`}
                >
                  {label}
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
                  className={`-my-3 flex min-h-11 items-center text-row transition-colors hover:text-foreground ${isActive(pathname, href) ? "text-foreground" : "text-muted"}`}
                >
                  {label}
                </AppLink>
              </li>
            ))}
          </ul>
        </div>

        <MenuContact />
      </div>
    </div>
  );
}

type SiteNavProps = {
  /** Aura theme: links sit on the gradient on the home page, so they use full-strength text there. */
  strongOnHome?: boolean;
};

/** Pure markup; `pathname` is empty while the real path is unknown (prerender fallback). */
export function SiteNavLinks({ pathname, strongOnHome = false }: SiteNavProps & { pathname: string }) {
  const idle = strongOnHome && pathname === "/" ? "text-foreground" : "text-muted";
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);

  // Close the menu after navigating.
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMenuOpen(false);
  }

  return (
    <>
      <div className={`hidden items-center sm:-my-2 sm:flex ${layoutStyles.wrap}`}>
        <nav aria-label="Main">
          <ul className={`flex items-center ${layoutStyles.list}`}>
            {primaryNav.map(({ href, label }) => {
              const active = isActive(pathname, href);
              return (
                <li key={href}>
                  <AppLink
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`text-small transition-colors hover:text-foreground ${layoutStyles.link} ${active ? "font-medium text-foreground" : idle}`}
                  >
                    {label}
                  </AppLink>
                </li>
              );
            })}
          </ul>
        </nav>
        <ThemeToggle large={layoutStyles.largeToggle} />
      </div>

      <div className="-my-2.5 flex items-center gap-4 sm:hidden">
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

      {menuOpen && <MobileMenu pathname={pathname} onClose={() => setMenuOpen(false)} />}
    </>
  );
}

export function SiteNav(props: SiteNavProps) {
  return <SiteNavLinks pathname={usePathname()} {...props} />;
}
