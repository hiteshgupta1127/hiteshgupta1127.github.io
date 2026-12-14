"use client";

import { useState } from "react";

import { fontPresets, type FontPresetName } from "@/lib/font-presets";
import { themes, type ThemeName } from "@/lib/theme";

const afterThemes: readonly string[] = ["after", "after-aura", "review"];
const helper = "http://localhost:3005";

/** Temporary: switches theme and font preset by rewriting site.config.ts through scripts/dev-switcher.mjs. */
export function DevSwitcher({ theme, fontPreset }: { theme: ThemeName; fontPreset?: FontPresetName }) {
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(true);
  const layout = afterThemes.includes(theme) ? "after" : "classic";

  async function apply(nextTheme: string, nextPreset: string) {
    const nextLayout = afterThemes.includes(nextTheme) ? "after" : "classic";
    const preset = nextPreset && nextPreset in fontPresets && nextLayout in fontPresets[nextPreset as FontPresetName] ? nextPreset : "";
    setMessage("Saving…");
    try {
      const response = await fetch(helper, { method: "POST", body: JSON.stringify({ theme: nextTheme, fontPreset: preset }) });
      setMessage(response.ok ? "Saved. Reloading…" : "Could not save.");
    } catch {
      setMessage("Run: node scripts/dev-switcher.mjs");
    }
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-4 left-4 z-50 rounded-full border border-line-strong bg-surface px-3 py-1.5 text-label"
      >
        Switcher
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 left-4 z-50 flex w-64 flex-col gap-2 rounded-card border border-line-strong bg-surface p-3 text-label shadow-lg">
      <div className="flex items-center justify-between">
        <span className="font-mono uppercase">Dev switcher</span>
        <button type="button" onClick={() => setOpen(false)} className="text-muted">
          Hide
        </button>
      </div>
      <label className="flex flex-col gap-1">
        Theme
        <select
          value={theme}
          onChange={(event) => apply(event.target.value, fontPreset ?? "")}
          className="rounded-control border border-line-strong bg-canvas p-1.5"
        >
          {(Object.keys(themes) as ThemeName[]).map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1">
        Font preset
        <select
          value={fontPreset ?? ""}
          onChange={(event) => apply(theme, event.target.value)}
          className="rounded-control border border-line-strong bg-canvas p-1.5"
        >
          <option value="">Site fonts (none)</option>
          {(Object.entries(fontPresets) as [FontPresetName, { label: string }][])
            .filter(([name]) => layout in fontPresets[name])
            .map(([name, { label }]) => (
              <option key={name} value={name}>
                {label}
              </option>
            ))}
        </select>
      </label>
      {message && <p className="text-muted">{message}</p>}
    </div>
  );
}
