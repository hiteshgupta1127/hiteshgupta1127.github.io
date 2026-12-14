/** A plain string, or two layouts of the same snippet: `narrow` is reflowed to fit a phone without scrolling. */
export type Code = string | { wide: string; narrow: string };

import { theme } from "@/lib/theme";

const boxBase = theme.after
  ? "max-w-measure overflow-x-auto rounded-control border border-line bg-subtle p-6 font-mono text-code-sm sm:text-code"
  : "overflow-x-auto rounded-control border border-line bg-subtle p-5 font-mono text-code-sm sm:text-code";

/** `fill`: the box spans its column instead of stopping at the reading measure. */
export function CodeBlock({ code, fill = false }: { code: Code; fill?: boolean }) {
  const box = fill ? boxBase.replace("max-w-measure ", "") : boxBase;

  if (typeof code === "string") {
    return (
      <pre className={box}>
        <code>{code}</code>
      </pre>
    );
  }

  return (
    <>
      <pre className={`${box} sm:hidden`}>
        <code>{code.narrow}</code>
      </pre>
      <pre className={`${box} hidden sm:block`}>
        <code>{code.wide}</code>
      </pre>
    </>
  );
}
