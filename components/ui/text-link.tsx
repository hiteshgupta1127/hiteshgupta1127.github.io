import { AppLink } from "@/components/ui/app-link";

type TextLinkProps = {
  href: string;
  children: React.ReactNode;
  tone?: "muted" | "default";
};

export function TextLink({ href, children, tone = "muted" }: TextLinkProps) {
  const color = tone === "muted" ? "text-muted hover:text-foreground" : "text-foreground";

  return (
    <AppLink
      href={href}
      className={`inline-flex items-center underline-offset-4 transition-colors hover:underline max-sm:-my-3 max-sm:min-h-11 ${color}`}
    >
      {children}
    </AppLink>
  );
}
