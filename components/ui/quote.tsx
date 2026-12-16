import { theme } from "@/lib/theme";

export function Quote({ children }: { children: React.ReactNode }) {
  if (theme.grid) {
    return (
      <blockquote
        data-accent
        className="max-w-[715px] border-l border-line-strong py-1 pl-6 font-serif text-quote-sm text-pretty italic sm:text-quote"
      >
        {children}
      </blockquote>
    );
  }

  return (
    <blockquote
      data-accent
      className="border-l border-line-strong py-1 pl-5 font-serif text-quote-sm text-pretty italic sm:text-quote"
    >
      {children}
    </blockquote>
  );
}
