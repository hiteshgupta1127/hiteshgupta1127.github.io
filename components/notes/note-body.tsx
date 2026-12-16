import { DocCode } from "@/components/notes/doc-code";
import { CodeBlock } from "@/components/ui/code-block";
import { Quote } from "@/components/ui/quote";
import type { NoteBlock } from "@/content/notes";
import { slugify } from "@/lib/format";
import { theme } from "@/lib/theme";

type Variant = "short" | "long";

function Table({ columns, rows }: { columns: readonly string[]; rows: readonly (readonly string[])[] }) {
  return (
    <div className="overflow-x-auto rounded-control border border-line">
      <table className="w-full text-left text-small">
        <thead>
          <tr className="font-mono text-tiny text-muted uppercase">
            {columns.map((column, index) => (
              <th key={index} scope="col" className="px-4 py-3.5 font-normal">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, ...cells], index) => (
            <tr key={label} className={`border-t border-line ${index % 2 === 1 ? "bg-subtle" : ""}`}>
              <th scope="row" className="w-35 px-4 py-3.5 align-top font-normal">
                {label}
              </th>
              {cells.map((cell, cellIndex) => (
                <td key={cellIndex} className="px-4 py-3.5 align-top">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function BlockView({ block, variant }: { block: NoteBlock; variant: Variant }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p
          className={
            variant === "long"
              ? "reader-text text-pretty"
              : `text-body text-pretty sm:text-body-lg ${theme.grid ? "max-w-reading" : ""}`
          }
        >
          {block.text}
        </p>
      );
    case "heading":
      return (
        <h2
          id={slugify(block.text)}
          className={`mt-5 border-t border-line pt-6 font-serif text-subheading ${theme.grid ? "sm:text-essay-heading" : "sm:text-doc-heading"}`}
        >
          {block.text}
        </h2>
      );
    case "subheading":
      return variant === "long" ? (
        <h3 id={slugify(block.text)} className="mt-3 text-doc-subheading font-semibold">
          {block.text}
        </h3>
      ) : theme.grid ? (
        <h2 className="max-w-measure text-subheading-sm font-medium sm:text-essay-heading">{block.text}</h2>
      ) : (
        <h2 className="text-subheading-sm font-medium sm:text-subheading">{block.text}</h2>
      );
    case "quote":
      return <Quote>{block.text}</Quote>;
    case "code":
      return variant === "long" && typeof block.code === "string" ? (
        <DocCode code={block.code} language={block.language} />
      ) : (
        <CodeBlock code={block.code} />
      );
    case "table":
      return <Table columns={block.columns} rows={block.rows} />;
    case "tip":
      return (
        <p className="rounded-node border-l-2 border-tip bg-tip/10 px-4.5 py-3.5 text-row text-pretty">
          <strong className="font-semibold">Tip:</strong> {block.text}
        </p>
      );
  }
}

export function NoteBody({ blocks, variant = "short" }: { blocks: readonly NoteBlock[]; variant?: Variant }) {
  return (
    <div className={`flex flex-col gap-6 ${theme.grid && variant === "short" ? "lg:pl-column" : ""}`}>
      {blocks.map((block, index) => (
        <BlockView key={index} block={block} variant={variant} />
      ))}
    </div>
  );
}
