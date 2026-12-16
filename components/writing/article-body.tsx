import { CodeBlock } from "@/components/ui/code-block";
import { Quote } from "@/components/ui/quote";
import type { Block } from "@/content/posts";
import { theme } from "@/lib/theme";

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p className={`text-body text-pretty sm:text-body-lg ${theme.grid ? "max-w-reading" : ""}`}>{block.text}</p>
      );
    case "heading":
      return theme.grid ? (
        <h2 className="mt-6 -mb-3 max-w-measure text-subheading-sm font-medium sm:text-essay-heading">{block.text}</h2>
      ) : (
        <h2 className="mt-6 -mb-3 text-subheading-sm font-medium sm:text-subheading">{block.text}</h2>
      );
    case "quote":
      return <Quote>{block.text}</Quote>;
    case "code":
      return <CodeBlock code={block.code} />;
  }
}

export function ArticleBody({ blocks }: { blocks: readonly Block[] }) {
  return (
    <div className={`flex flex-col gap-6 ${theme.grid ? "lg:mt-[calc(var(--article-pull)*-1)] lg:pl-column" : ""}`}>
      {blocks.map((block, index) => (
        <BlockView key={index} block={block} />
      ))}
    </div>
  );
}
