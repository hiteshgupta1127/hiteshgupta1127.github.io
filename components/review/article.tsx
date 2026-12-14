import { CodeBlock } from "@/components/ui/code-block";
import { TextLink } from "@/components/ui/text-link";
import type { Post } from "@/content/posts";
import { formatMonthYear, slugify } from "@/lib/format";

/** Review redesign article: a left column with the back link and contents, the text beside it. */
export function ReviewArticle({ post, next }: { post: Post; next: Post }) {
  const [lead, ...blocks] = post.body;
  const headings = post.body.filter((block) => block.type === "heading");

  return (
    <div className="flex flex-col gap-8 pt-12 pb-16 sm:pb-24 lg:flex-row lg:gap-6 lg:pt-16">
      <aside className="flex flex-col gap-4 lg:sticky lg:top-6 lg:w-96 lg:shrink-0 lg:self-start lg:pr-12">
        <span className="flex min-h-5 items-center text-small">
          <TextLink href="/writing" direction="back">
            All writing
          </TextLink>
        </span>
        <p className="font-mono text-caption text-muted">
          {post.topic} · {formatMonthYear(post.date)} · {post.readingMinutes} min read
        </p>
        {headings.length > 0 && (
          <nav aria-labelledby="toc-title" className="flex flex-col gap-4 border-t border-line pt-4">
            <p id="toc-title" className="font-mono text-label tracking-eyebrow text-muted uppercase">
              In this article
            </p>
            <ul className="flex flex-col gap-4 text-small leading-normal">
              {headings.map(({ text }) => (
                <li key={text}>
                  <a href={`#${slugify(text)}`} className="transition-colors hover:text-muted">
                    {text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </aside>

      <article className="flex min-w-0 flex-1 flex-col gap-6">
        <h1 className="text-review-title-sm font-semibold sm:text-review-title">{post.title}</h1>
        {lead?.type === "paragraph" && (
          <p className="max-w-measure text-review-lead text-pretty text-muted">{lead.text}</p>
        )}
        {blocks.map((block, index) => {
          switch (block.type) {
            case "heading":
              return (
                <h2
                  key={index}
                  id={slugify(block.text)}
                  className="mt-10 text-section-sm font-semibold sm:text-review-heading"
                >
                  {block.text}
                </h2>
              );
            case "paragraph":
              return (
                <p key={index} className="max-w-measure text-review-body text-pretty">
                  {block.text}
                </p>
              );
            case "quote":
              return (
                <blockquote
                  key={index}
                  className="max-w-measure rounded-card border border-line bg-surface p-6 text-section-sm font-semibold text-pretty"
                >
                  {block.text}
                </blockquote>
              );
            case "code":
              return <CodeBlock key={index} code={block.code} />;
          }
        })}
        <nav aria-label="Next post" className="border-t border-line pt-6 text-small">
          <TextLink href={`/writing/${next.slug}`} tone="default">
            {`Next: ${next.title}`}
          </TextLink>
        </nav>
      </article>
    </div>
  );
}
