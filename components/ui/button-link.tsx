import { AppLink, type AppLinkProps } from "@/components/ui/app-link";
import { byLayout } from "@/lib/theme";

const layoutStyles = byLayout({
  column: {
    button: "h-11 px-5 sm:h-10",
    row: "flex flex-wrap gap-3",
  },
  /** Grid layout: 48px tall at every size. */
  grid: {
    button: "h-12 px-6",
    row: "flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-4",
  },
});

const base = "inline-flex items-center justify-center rounded-full text-control font-medium transition-colors";

const variants = {
  solid: "bg-foreground text-canvas hover:bg-foreground/90",
  outline: "border border-line-control text-foreground hover:bg-subtle",
} as const;

type ButtonLinkProps = AppLinkProps & { variant?: keyof typeof variants };

export function ButtonLink({ variant = "outline", className, children, ...props }: ButtonLinkProps) {
  return (
    <AppLink
      className={[base, layoutStyles.button, variants[variant], className].filter(Boolean).join(" ")}
      {...props}
    >
      <span className="text-trim-cap">{children}</span>
    </AppLink>
  );
}

export function ButtonRow({ children }: { children: React.ReactNode }) {
  return <div className={layoutStyles.row}>{children}</div>;
}
