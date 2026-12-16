import type { ThemeName } from "@/lib/theme";

/**
 * Site-wide settings. Change a value, save, and the dev server reloads.
 *
 * theme, by Figma design (Page 8 of the "notes" file):
 *   V3.2 (Inter):         "classic", with the grid layout "classic-grid" (V3.2 After)
 *   T6 (Plus Jakarta):    "quiet", with the grid layout "quiet-grid" (T6 V2)
 *   V7 (Geist Sans):      "geist", with the grid layout "geist-grid" (V7 After)
 * Also: "default" (the one-page site), "aura" and "aura-grid" (V3.2-G: gradient hero and contact card).
 * See lib/theme.ts for what each theme changes.
 */
export const siteConfig: { theme: ThemeName } = {
  theme: "geist-grid",
};
