"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { TextLink } from "@/components/ui/text-link";
import { slugify } from "@/lib/format";
import { byLayout } from "@/lib/theme";

const storageKey = "reader";

const captionSize = byLayout({ column: "text-tiny", grid: "text-label" });
const outlineSize = byLayout({ column: "text-caption", grid: "text-small" });

const options = {
  size: { label: "Text size", values: { "A−": "1rem", A: "1.0625rem", "A+": "1.125rem", "A++": "1.25rem" } },
  width: { label: "Line width", values: { Narrow: "34rem", Normal: "42rem", Wide: "48rem" } },
  spacing: { label: "Line spacing", values: { Tight: "1.5", Normal: "1.65", Airy: "1.85" } },
  font: { label: "Body font", values: { Sans: "var(--font-sans)", Serif: "var(--font-serif)" } },
} as const;

type Settings = { [K in keyof typeof options]: Extract<keyof (typeof options)[K]["values"], string> };
const defaults: Settings = { size: "A+", width: "Normal", spacing: "Normal", font: "Sans" };

function readSaved(): Settings {
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(storageKey) ?? "{}") };
  } catch {
    return defaults;
  }
}

function Segmented<K extends keyof Settings>({
  name,
  value,
  onChange,
}: {
  name: K;
  value: Settings[K];
  onChange: (value: Settings[K]) => void;
}) {
  const choices = Object.keys(options[name].values) as Settings[K][];
  return (
    <fieldset className="flex flex-col gap-1.5">
      <legend className={`pb-1.5 font-mono text-muted uppercase ${captionSize}`}>
        {options[name].label}
      </legend>
      <div className="flex rounded-control bg-subtle p-1">
        {choices.map((choice) => (
          <button
            key={choice}
            type="button"
            aria-pressed={choice === value}
            onClick={() => onChange(choice)}
            className={`flex-1 cursor-pointer rounded-row py-1.5 text-caption transition-colors ${choice === value ? "bg-surface font-semibold shadow-sm" : "text-muted hover:text-foreground"}`}
          >
            {choice}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

type Heading = { text: string; label: string };

type LongNoteProps = {
  back: { href: string; label: string };
  eyebrow: string;
  title: string;
  readingMinutes: number;
  outline: readonly Heading[];
  sidebar: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
};

/** Docs layout for long notes: library on the left, outline on the right, reader settings under "Aa". */
export function LongNote({ back, eyebrow, title, readingMinutes, outline, sidebar, footer, children }: LongNoteProps) {
  const [settings, setSettings] = useState<Settings>(defaults);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [focus, setFocus] = useState(false);
  const [active, setActive] = useState(0);
  const [minutesLeft, setMinutesLeft] = useState(readingMinutes);
  const articleRef = useRef<HTMLElement>(null);

  const change = useCallback((next: Settings) => {
    setSettings(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Private mode: settings last until reload.
    }
  }, []);

  // Saved settings are only known in the browser.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setSettings(readSaved()), []);

  // Outline highlight and minutes left, both from scroll position.
  useEffect(() => {
    function onScroll() {
      const article = articleRef.current;
      if (!article) return;
      const { top, height } = article.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -top / Math.max(1, height - window.innerHeight)));
      setMinutesLeft(Math.ceil(readingMinutes * (1 - progress)));

      const passed = outline.findLastIndex(({ text }) => {
        const heading = document.getElementById(slugify(text));
        return heading !== null && heading.getBoundingClientRect().top < window.innerHeight * 0.3;
      });
      setActive(Math.max(0, passed));
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [outline, readingMinutes]);

  // F toggles focus mode, unless the reader is typing.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const typing = event.target instanceof HTMLElement && event.target.closest("input, textarea, [contenteditable]");
      if (event.key.toLowerCase() === "f" && !event.metaKey && !event.ctrlKey && !typing) setFocus((on) => !on);
      if (event.key === "Escape") setSettingsOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const style = {
    "--reader-size": options.size.values[settings.size],
    "--reader-measure": options.width.values[settings.width],
    "--reader-leading": options.spacing.values[settings.spacing],
    "--reader-font": options.font.values[settings.font],
  } as React.CSSProperties;

  return (
    <>
      {!focus && (
        <aside className="fixed top-16 bottom-0 left-0 hidden w-68 overflow-y-auto border-r border-line xl:block">
          {sidebar}
        </aside>
      )}

      <article ref={articleRef} style={style} className="reader-measure flex flex-col">
        <div className="flex items-center justify-between gap-4">
          <p className="text-small">
            <TextLink href={back.href}>
              {back.label}
            </TextLink>
          </p>
          <div className="relative">
            <button
              type="button"
              aria-expanded={settingsOpen}
              aria-label="Reader settings"
              onClick={() => setSettingsOpen(!settingsOpen)}
              className="cursor-pointer font-serif text-xl"
            >
              Aa
            </button>
            {settingsOpen && (
              <div className="absolute top-full right-0 z-20 mt-2 flex w-80 flex-col gap-3.5 rounded-card border border-line bg-surface p-3.5 shadow-lg">
                <Segmented name="size" value={settings.size} onChange={(size) => change({ ...settings, size })} />
                <Segmented name="width" value={settings.width} onChange={(width) => change({ ...settings, width })} />
                <Segmented
                  name="spacing"
                  value={settings.spacing}
                  onChange={(spacing) => change({ ...settings, spacing })}
                />
                <Segmented name="font" value={settings.font} onChange={(font) => change({ ...settings, font })} />
                <button
                  type="button"
                  aria-pressed={focus}
                  onClick={() => setFocus(!focus)}
                  className="flex cursor-pointer items-center justify-between rounded-control border border-line px-3 py-3 text-small font-medium"
                >
                  <span>
                    <span aria-hidden="true">⤢</span> Focus mode
                  </span>
                  <kbd className="rounded-row bg-subtle px-1.5 py-0.5 font-mono text-tiny font-normal text-muted">
                    F
                  </kbd>
                </button>
                <button
                  type="button"
                  onClick={() => change(defaults)}
                  className="cursor-pointer text-caption text-muted hover:text-foreground"
                >
                  Reset to default
                </button>
              </div>
            )}
          </div>
        </div>

        <p className="mt-5 font-mono text-label text-muted uppercase">{eyebrow}</p>
        <h1 className="mt-4 text-essay-sm font-light sm:text-essay">{title}</h1>
        <div className="mt-7">{children}</div>
        <div className="mt-14">{footer}</div>
      </article>

      {!focus && (
        <>
          <nav aria-label="On this page" className="left-toc fixed top-52 hidden w-50 xl:block">
            <p className={`pb-3.5 font-mono text-muted uppercase ${captionSize}`}>
              On this page
            </p>
            <ul className="flex flex-col gap-3 border-l border-line pl-3.5">
              {outline.map(({ text, label }, index) => (
                <li key={text}>
                  <a
                    href={`#${slugify(text)}`}
                    aria-current={index === active ? "location" : undefined}
                    className={`block transition-colors ${outlineSize} hover:text-foreground ${index === active ? "font-medium" : "text-muted"}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <p className="fixed top-1/2 right-5 hidden rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-tiny text-muted uppercase xl:block">
            {minutesLeft} min left
          </p>
        </>
      )}
    </>
  );
}
