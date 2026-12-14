import type { CSSProperties } from "react";

import { presetFontVar } from "./preset-font-vars";
import { type FontPreset, type FontPresetName, type Role, fontPresets } from "./font-presets";

const weights: Record<string, number> = {
  Light: 300,
  Regular: 400,
  Italic: 400,
  Medium: 500,
  SemiBold: 600,
  "Semi Bold": 600,
  Semibold: 600,
  Bold: 700,
  ExtraBold: 800,
};

const fallbackStacks = {
  sans: "ui-sans-serif, system-ui, sans-serif",
  serif: "ui-serif, Georgia, serif",
  mono: "ui-monospace, SFMono-Regular, monospace",
};

function family(name: string, kind: keyof typeof fallbackStacks) {
  return `${presetFontVar[name] ?? "var(--font-inter)"}, ${fallbackStacks[kind]}`;
}

function role(prefix: string, [name, style, tracking]: Role): Record<string, string | number> {
  return {
    [`--pf-${prefix}-family`]: family(name, "sans"),
    [`--pf-${prefix}-weight`]: weights[style] ?? 400,
    [`--pf-${prefix}-style`]: style === "Italic" ? "italic" : "normal",
    [`--pf-${prefix}-tracking`]: `${tracking / 100}em`,
  };
}

/** Inline variables for <html>: swaps body, mono and heading fonts to the chosen Figma preset. */
export function fontPresetStyle(name: FontPresetName, layout: "classic" | "after"): CSSProperties {
  const preset: FontPreset = fontPresets[name];
  const spec = preset[layout];
  if (!spec) throw new Error(`Font preset "${name}" has no ${layout} design in Figma.`);

  const style = {
    "--font-inter": family(spec.body[0], "sans"),
    "--font-geist-mono": family(spec.mono[0], "mono"),
    ...role("h1", spec.h1),
    ...role("sub", spec.sub),
    ...role("title", spec.title),
    "--pf-mono-weight": weights[spec.mono[1]] ?? 400,
    "--pf-mono-tracking": `${spec.mono[2] / 100}em`,
  };
  if (spec.bg.toLowerCase() !== "#fbfaf8") Object.assign(style, { "--canvas": `light-dark(${spec.bg}, #0e0e0d)` });
  return style as CSSProperties;
}
