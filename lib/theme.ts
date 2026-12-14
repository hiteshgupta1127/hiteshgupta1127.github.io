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
};

/** Every design the site can be built with. Pick one in site.config.ts. */
export const themes = {
  default: { fullSite: false, heroAura: false, homeContact: "prompt" },
  classic: { figma: "V3.2", fullSite: true, heroAura: false, homeContact: "prompt" },
  aura: { figma: "V3.2-G", fullSite: true, heroAura: true, homeContact: "card" },
} as const satisfies Record<string, Theme>;

export type ThemeName = keyof typeof themes;

export const theme: Theme = themes[siteConfig.theme];

/** Call first in any page beyond the home page: one-page themes build it as a 404. */
export function requireFullSite() {
  if (!theme.fullSite) notFound();
}
