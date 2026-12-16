import type { SiteConfig } from "@/lib/theme";

/**
 * Site-wide settings. Change a value, save, and the dev server reloads.
 * The three design choices are independent: any combination works.
 *
 *   style     "classic"  Inter (Figma V3.2)
 *             "quiet"    Plus Jakarta Sans headings (Figma T6)
 *             "geist"    Geist Sans (Figma V7)
 *   layout    "column"   one centred column
 *             "grid"     1200px grid, section titles in a left column (Figma "After" / V2)
 *   gradient  true       gradient wash behind the home hero, and a gradient contact card (Figma V3.2-G)
 *
 *   fullSite  false      only the one-page home, as the site launched
 *
 * Figma designs: classic = V3.2 / V3.2 After, quiet = T6 V1 / V2, geist = V7 / V7 After.
 * See lib/theme.ts for what each choice changes.
 */
export const siteConfig: SiteConfig = {
  style: "classic",
  layout: "column",
  gradient: false,
  fullSite: true,
};
