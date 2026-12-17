import hljs from "highlight.js/lib/core";
import java from "highlight.js/lib/languages/java";
import plaintext from "highlight.js/lib/languages/plaintext";

import { CodeFrame } from "@/components/ui/code-frame";
import { byLayout } from "@/lib/theme";

hljs.registerLanguage("java", java);
hljs.registerLanguage("plaintext", plaintext);

/** The grid layout stops a block at the reading measure. */
const readingWidth = byLayout({ column: "", grid: "max-w-measure" });

/** A plain string, or two layouts of the same snippet: `narrow` is reflowed to fit a phone without scrolling. */
export type Code = string | { wide: string; narrow: string };

/** Languages the site highlights, by the name shown in the code bar. */
export type CodeLanguage = "Java" | "Text";

const grammars: Record<CodeLanguage, string> = { Java: "java", Text: "plaintext" };

type CodeBlockProps = {
  code: Code;
  language?: CodeLanguage;
  /** The block spans its column instead of stopping at the reading measure. */
  fill?: boolean;
  /** Phones scroll the wide snippet instead of reflowing it. */
  scroll?: boolean;
};

export function CodeBlock({ code, language = "Java", fill = false, scroll = false }: CodeBlockProps) {
  const width = fill ? "" : readingWidth;

  function frame(source: string, className = "") {
    const { value } = hljs.highlight(source, { language: grammars[language] });
    return <CodeFrame language={language} code={source} html={value} className={`${width} ${className}`} />;
  }

  if (typeof code === "string") return frame(code);
  if (scroll) return frame(code.wide);

  return (
    <>
      {frame(code.narrow, "sm:hidden")}
      {frame(code.wide, "hidden sm:block")}
    </>
  );
}
