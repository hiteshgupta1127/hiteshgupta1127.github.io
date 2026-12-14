import { notFound } from "next/navigation";

import { siteConfig } from "@/site.config";

type Theme = {
  /** Shown in the Figma file as this page name. */
  figma?: string;
  /** Header, nav and every page. Off: only the one-page home, as the site launched. */
  fullSite: boolean;
  /** Gradient wash behind the top of the home page. */
  heroAura: boolean;
  /** How the home page ends: a plain Contact section, or a gradient card. */
  homeContact: "prompt" | "card";
  /** V3.2 After: 1200px pages, section titles in a left column, larger type. */
  after: boolean;
  /** Figma "Review redesign" (page 7, V2): divider-separated sections, a left title column, new home, project and article pages. Builds on `after`. */
  review: boolean;
};

/** Every design the site can be built with. Pick one in site.config.ts. */
export const themes = {
  default: { fullSite: false, heroAura: false, homeContact: "prompt", after: false, review: false },
  classic: { figma: "V3.2", fullSite: true, heroAura: false, homeContact: "prompt", after: false, review: false },
  aura: { figma: "V3.2-G", fullSite: true, heroAura: true, homeContact: "card", after: false, review: false },
  after: { figma: "V3.2 After", fullSite: true, heroAura: false, homeContact: "prompt", after: true, review: false },
  "after-aura": { figma: "V3.2-G After", fullSite: true, heroAura: true, homeContact: "card", after: true, review: false },
  review: { figma: "Review redesign", fullSite: true, heroAura: false, homeContact: "prompt", after: true, review: true },
} as const satisfies Record<string, Theme>;

export type ThemeName = keyof typeof themes;

export const theme: Theme = themes[siteConfig.theme];

/** Call first in any page beyond the home page: one-page themes build it as a 404. */
export function requireFullSite() {
  if (!theme.fullSite) notFound();
}
