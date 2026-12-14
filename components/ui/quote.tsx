import { theme } from "@/lib/theme";

export function Quote({ children }: { children: React.ReactNode }) {
  if (theme.after) {
    return (
      <blockquote className="max-w-measure border-l border-line-strong py-1 pl-6 font-serif text-quote-sm text-pretty italic sm:text-quote">
        {children}
      </blockquote>
    );
  }

  return (
    <blockquote className="border-l border-line-strong py-1 pl-5 font-serif text-quote-sm text-pretty italic sm:text-quote">
      {children}
    </blockquote>
  );
}
