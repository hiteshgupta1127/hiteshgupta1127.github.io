import { AppLink } from "@/components/ui/app-link";
import type { Post } from "@/content/posts";
import { formatMonthYear } from "@/lib/format";
import { byLayout } from "@/lib/theme";

const rowPadding = byLayout({ column: "py-3.5", grid: "py-4" });

/** `hiddenOnPhone`: positions of rows to leave out on phones. */
export function PostList({
  posts,
  hiddenOnPhone = [],
  roomyOnPhone = false,
}: {
  posts: readonly Post[];
  hiddenOnPhone?: readonly number[];
  roomyOnPhone?: boolean;
}) {
  return (
    <ul className="flex flex-col">
      {posts.map((post, index) => (
        <li key={post.slug} className={hiddenOnPhone.includes(index) ? "hidden sm:block" : undefined}>
          <AppLink
            href={`/writing/${post.slug}`}
            className={`group flex flex-col gap-1 border-b border-line sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 sm:py-4 ${roomyOnPhone ? "py-4" : rowPadding}`}
          >
            <span className="text-row text-pretty underline-offset-4 group-hover:underline">{post.title}</span>
            <time dateTime={post.date} className="shrink-0 font-mono text-label text-muted uppercase sm:normal-case">
              {formatMonthYear(post.date)}
            </time>
          </AppLink>
        </li>
      ))}
    </ul>
  );
}
