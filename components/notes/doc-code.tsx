"use client";

import { useState } from "react";

/** Code with a bar on top: language and line count, plus wrap and copy. */
export function DocCode({ code, language = "Code" }: { code: string; language?: string }) {
  const [wrap, setWrap] = useState(false);
  const [copied, setCopied] = useState(false);
  const lines = code.split("\n").length;

  async function copy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  const action = "cursor-pointer uppercase transition-colors hover:text-foreground";

  return (
    <figure className="overflow-hidden rounded-control border border-line bg-subtle">
      <figcaption className="flex items-center justify-between border-b border-line py-2.25 pr-3 pl-4 font-mono text-tiny text-muted uppercase">
        <span>
          {language} · {lines} {lines === 1 ? "line" : "lines"}
        </span>
        <span className="flex gap-3.5">
          <button type="button" aria-pressed={wrap} onClick={() => setWrap(!wrap)} className={action}>
            Wrap
          </button>
          <button type="button" onClick={copy} className={action}>
            {copied ? "Copied" : "Copy"}
          </button>
        </span>
      </figcaption>
      <pre className={`px-4 py-3.5 font-mono text-code ${wrap ? "whitespace-pre-wrap" : "overflow-x-auto"}`}>
        <code>{code}</code>
      </pre>
    </figure>
  );
}
