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
  /** Plus Jakarta Sans headings (Figma T6). */
  quiet: boolean;
  /** Geist Sans in place of Inter (Figma V7). */
  geist: boolean;
  /** The 1200px grid layout, section titles in a left column (Figma "After" / V2). */
  grid: boolean;
};

/** Every design the site can be built with. Pick one in site.config.ts. */
export const themes = {
  default: { fullSite: false, heroAura: false, homeContact: "prompt", quiet: false, geist: false, grid: false },
  classic: { figma: "V3.2", fullSite: true, heroAura: false, homeContact: "prompt", quiet: false, geist: false, grid: false },
  aura: { figma: "V3.2-G", fullSite: true, heroAura: true, homeContact: "card", quiet: false, geist: false, grid: false },
  "classic-grid": { figma: "V3.2 After", fullSite: true, heroAura: false, homeContact: "prompt", quiet: false, geist: false, grid: true },
  "aura-grid": { figma: "V3.2-G After", fullSite: true, heroAura: true, homeContact: "card", quiet: false, geist: false, grid: true },
  quiet: { figma: "T6 V1", fullSite: true, heroAura: false, homeContact: "prompt", quiet: true, geist: false, grid: false },
  "quiet-grid": { figma: "T6 V2", fullSite: true, heroAura: false, homeContact: "prompt", quiet: true, geist: false, grid: true },
  geist: { figma: "V7", fullSite: true, heroAura: false, homeContact: "prompt", quiet: false, geist: true, grid: false },
  "geist-grid": { figma: "V7 After", fullSite: true, heroAura: false, homeContact: "prompt", quiet: false, geist: true, grid: true },
} as const satisfies Record<string, Theme>;

export type ThemeName = keyof typeof themes;

export const theme: Theme = themes[siteConfig.theme];

/** Call first in any page beyond the home page: one-page themes build it as a 404. */
export function requireFullSite() {
  if (!theme.fullSite) notFound();
}
