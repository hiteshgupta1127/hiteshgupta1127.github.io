import { byLayout } from "@/lib/theme";

const layoutStyles = byLayout({ column: "pl-5", grid: "max-w-[715px] pl-6" });

export function Quote({ children }: { children: React.ReactNode }) {
  return (
    <blockquote
      data-accent
      className={`border-l border-line-strong py-1 font-serif text-quote-sm text-pretty italic sm:text-quote ${layoutStyles}`}
    >
      {children}
    </blockquote>
  );
}
