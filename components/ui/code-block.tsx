/** A plain string, or two layouts of the same snippet: `narrow` is reflowed to fit a phone without scrolling. */
export type Code = string | { wide: string; narrow: string };

import { theme } from "@/lib/theme";

const boxBase = "overflow-x-auto rounded-control border border-line bg-subtle p-5 font-mono text-code-sm sm:text-code";
const gridBox =
  "max-w-measure overflow-x-auto rounded-control border border-line bg-subtle p-6 font-mono text-code-sm sm:text-code";
const gridBoxFill = gridBox.replace("max-w-measure ", "");

/** `fill`: the box spans its column instead of stopping at the reading measure. `scroll`: phones scroll the wide snippet instead of reflowing it. */
export function CodeBlock({ code, fill = false, scroll = false }: { code: Code; fill?: boolean; scroll?: boolean }) {
  const box = theme.grid ? (fill ? gridBoxFill : gridBox) : boxBase;

  if (typeof code === "string") {
    return (
      <pre className={box}>
        <code>{code}</code>
      </pre>
    );
  }

  if (scroll) {
    return (
      <pre className={box}>
        <code>{code.wide}</code>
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
