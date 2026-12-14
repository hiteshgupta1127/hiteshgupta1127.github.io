"use client";

import { colorSchemeKey } from "@/lib/color-scheme";

function isDark(root: HTMLElement) {
  if (root.dataset.theme) return root.dataset.theme === "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function toggleTheme() {
  const root = document.documentElement;
  const next = isDark(root) ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem(colorSchemeKey, next);
  } catch {
    // Private mode: the choice lasts until the page reloads.
  }
}

/** Moon in light mode, sun in dark mode; CSS picks the icon so it never mismatches after hydration. */
/** `large`: 48px on desktop, as in the V3.2 After header. */
export function ThemeToggle({ large = false }: { large?: boolean }) {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch between light and dark mode"
      className={`flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-foreground/16 text-foreground transition-colors hover:bg-subtle sm:size-10 ${large ? "lg:size-12" : ""}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 18 18"
        className="size-4.5 dark:hidden"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M15 10.4A6.2 6.2 0 1 1 7.6 3a4.8 4.8 0 0 0 7.4 7.4Z" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 18 18"
        className="hidden size-4.5 dark:block"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      >
        <circle cx="9" cy="9" r="3.2" />
        <path d="M9 1.8v1.6M9 14.6v1.6M1.8 9h1.6M14.6 9h1.6M3.9 3.9 5 5M13 13l1.1 1.1M3.9 14.1 5 13M13 5l1.1-1.1" />
      </svg>
    </button>
  );
}
