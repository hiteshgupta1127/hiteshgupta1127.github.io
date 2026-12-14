import { CodeBlock } from "@/components/ui/code-block";
import { Quote } from "@/components/ui/quote";
import type { Block } from "@/content/posts";
import { theme } from "@/lib/theme";

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p className={`text-body text-pretty sm:text-body-lg ${theme.after ? "max-w-reading" : ""}`}>{block.text}</p>
      );
    case "heading":
      return theme.after ? (
        <h2 className="max-w-measure text-subheading-sm sm:text-essay-heading sm:font-medium">{block.text}</h2>
      ) : (
        <h2 className="text-subheading-sm sm:text-subheading">{block.text}</h2>
      );
    case "quote":
      return <Quote>{block.text}</Quote>;
    case "code":
      return <CodeBlock code={block.code} />;
  }
}

export function ArticleBody({ blocks }: { blocks: readonly Block[] }) {
  return (
    <div className={theme.after ? "flex flex-col gap-8 lg:pl-column" : "flex flex-col gap-7"}>
      {blocks.map((block, index) => (
        <BlockView key={index} block={block} />
      ))}
    </div>
  );
}
