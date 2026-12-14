import { AppLink, type AppLinkProps } from "@/components/ui/app-link";
import { theme } from "@/lib/theme";

const base =
  "inline-flex h-11 items-center justify-center rounded-full px-5 text-control font-medium transition-colors sm:h-10";

/** V3.2 After: 48px tall at every size. */
const baseAfter =
  "inline-flex h-12 items-center justify-center rounded-full px-6 text-control font-medium transition-colors";

const variants = {
  solid: "bg-foreground text-canvas hover:bg-foreground/90",
  outline: "border border-line-strong text-foreground hover:bg-subtle",
} as const;

type ButtonLinkProps = AppLinkProps & { variant?: keyof typeof variants };

export function ButtonLink({ variant = "outline", className, children, ...props }: ButtonLinkProps) {
  return (
    <AppLink
      className={[theme.after ? baseAfter : base, variants[variant], className].filter(Boolean).join(" ")}
      {...props}
    >
      <span className="text-trim-cap">{children}</span>
    </AppLink>
  );
}

export function ButtonRow({ children }: { children: React.ReactNode }) {
  if (theme.after) return <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-4">{children}</div>;
  return <div className="flex flex-wrap gap-3">{children}</div>;
}
