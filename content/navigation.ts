export type NavItem = { href: string; label: string };

export const primaryNav = [
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
  { href: "/resume", label: "Resume" },
] as const satisfies readonly NavItem[];

/** The phone menu lists Resume before Contact (Figma), the header nav the other way round. */
export const menuNav = [
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
] as const satisfies readonly NavItem[];
