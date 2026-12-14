import type { ThemeName } from "@/lib/theme";

/**
 * Site-wide settings. Change a value, save, and the dev server reloads.
 *
 * theme: "default" (the one-page site), "classic" (Figma V3.2, every page)
 * or "aura" (Figma V3.2-G, every page plus a gradient home hero and contact card).
 * See lib/theme.ts for what each theme changes.
 */
export const siteConfig: { theme: ThemeName } = {
  theme: "default",
};
