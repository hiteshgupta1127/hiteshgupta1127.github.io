import type { FontPresetName } from "@/lib/font-presets";
import type { ThemeName } from "@/lib/theme";

/**
 * Site-wide settings. Change a value, save, and the dev server reloads.
 *
 * theme: "default" (the one-page site), "classic" (Figma V3.2 Before, every page),
 * "aura" (Figma V3.2-G Before: every page plus a gradient home hero and contact card),
 * "after" (Figma V3.2 After: wider pages, section titles in a left column),
 * "after-aura" (Figma V3.2-G After: "after" plus the gradient hero and contact card),
 * or "review" (Figma page 7 V2, "Review redesign": dividers between sections, new home, project and article).
 * See lib/theme.ts for what each theme changes.
 *
 * fontPreset: leave out for the site's own fonts, or pick one of the Figma font variants in
 * lib/font-presets.ts, e.g. "type-6". The V1 presets are checked against Figma on "classic" and "aura";
 * the V2 presets on "review". On "after" and "after-aura" the V2 presets apply their fonts only, because
 * those layouts are not Figma's V2 design.
 */
export const siteConfig: { theme: ThemeName; fontPreset?: FontPresetName } = {
  theme: "classic",
  fontPreset: "type-6",
};
