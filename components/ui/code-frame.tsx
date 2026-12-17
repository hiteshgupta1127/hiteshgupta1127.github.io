"use client";

import { useState } from "react";

function WrapIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <line x1="3" x2="21" y1="6" y2="6" />
      <path d="M3 12h15a3 3 0 1 1 0 6h-4" />
      <polyline points="16 16 14 18 16 20" />
      <line x1="3" x2="11" y1="18" y2="18" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

type CodeFrameProps = {
  /** Display name of the language, shown in capitals in the bar. */
  language: string;
  /** The raw source: copied to the clipboard and used for the line count. */
  code: string;
  /** The same source as syntax-highlighted HTML. */
  html: string;
  className?: string;
};

/** A code block with a bar on top: language and line count, plus wrap and copy. */
export function CodeFrame({ language, code, html, className = "" }: CodeFrameProps) {
  const [wrap, setWrap] = useState(false);
  const [copied, setCopied] = useState(false);
  const lines = code.split("\n").length;

  async function copy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  const action = "flex cursor-pointer items-center gap-1.5 transition-colors hover:text-foreground";

  return (
    <figure className={`overflow-hidden rounded-control border border-line bg-subtle ${className}`}>
      <figcaption className="flex items-center justify-between border-b border-line py-2.25 pr-3 pl-4 font-mono text-code-sm text-muted">
        <span>
          <span className="uppercase">{language}</span> · {lines} {lines === 1 ? "line" : "lines"}
        </span>
        <span className="flex gap-4">
          <button type="button" aria-label="Wrap lines" aria-pressed={wrap} onClick={() => setWrap(!wrap)} className={action}>
            <WrapIcon />
          </button>
          <button type="button" onClick={copy} className={action}>
            <CopyIcon />
            {copied ? "Copied" : "Copy"}
          </button>
        </span>
      </figcaption>
      <pre className={`px-4 py-3.5 font-mono text-code-sm sm:text-code ${wrap ? "whitespace-pre-wrap" : "overflow-x-auto"}`}>
        <code dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </figure>
  );
}
