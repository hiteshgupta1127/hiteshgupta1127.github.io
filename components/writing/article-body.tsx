import { CodeBlock } from "@/components/ui/code-block";
import { Quote } from "@/components/ui/quote";
import type { Block } from "@/content/posts";
import { byLayout } from "@/lib/theme";

const layoutStyles = byLayout({
  column: { paragraph: "", heading: "sm:text-subheading", body: "" },
  grid: {
    paragraph: "max-w-reading",
    heading: "max-w-measure sm:text-essay-heading",
    body: "lg:mt-[calc(var(--article-pull)*-1)] lg:pl-column",
  },
});

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p className={`text-body text-pretty sm:text-body-lg ${layoutStyles.paragraph}`}>{block.text}</p>
      );
    case "heading":
      return (
        <h2 className={`mt-6 -mb-3 text-subheading-sm font-medium ${layoutStyles.heading}`}>{block.text}</h2>
      );
    case "quote":
      return <Quote>{block.text}</Quote>;
    case "code":
      return <CodeBlock code={block.code} />;
  }
}

export function ArticleBody({ blocks }: { blocks: readonly Block[] }) {
  return (
    <div className={`flex flex-col gap-6 ${layoutStyles.body}`}>
      {blocks.map((block, index) => (
        <BlockView key={index} block={block} />
      ))}
    </div>
  );
}
