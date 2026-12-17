import { notFound } from "next/navigation";

import { siteConfig } from "@/site.config";

/** The design choices in site.config.ts. They are independent of each other. */
export type SiteConfig = {
  /** Typeface and tone: Inter, Plus Jakarta Sans headings, or Geist Sans. */
  style: "classic" | "quiet" | "geist";
  /** One centred column, or the 1200px grid with section titles in a left column. */
  layout: "column" | "grid";
  /** Gradient wash behind the top of the home page, and a gradient contact card. */
  gradient: boolean;
  /** Header, nav and every page. Off: only the one-page home, as the site launched. */
  fullSite: boolean;
};

/** The choices as flags, which is what components read. */
export type Theme = {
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

function resolveTheme({ style, layout, gradient, fullSite }: SiteConfig): Theme {
  return {
    fullSite,
    heroAura: gradient,
    homeContact: gradient ? "card" : "prompt",
    quiet: style === "quiet",
    geist: style === "geist",
    grid: layout === "grid",
  };
}

export const theme: Theme = resolveTheme(siteConfig);

/** The value for the active layout, so a component lists its column and grid styles side by side. */
export function byLayout<T>(variants: { column: T; grid: T }): T {
  return variants[siteConfig.layout];
}

/** Call first in any page beyond the home page: one-page themes build it as a 404. */
export function requireFullSite() {
  if (!theme.fullSite) notFound();
}
