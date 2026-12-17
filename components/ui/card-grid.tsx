import { byLayout } from "@/lib/theme";

type Card = { name: string; kind: string; description: string; meta: string };

const layoutStyles = byLayout({
  column: {
    list: "gap-3",
    name: "text-title",
    kind: "",
    description: "text-secondary",
  },
  grid: {
    list: "gap-4",
    name: "text-card-sm sm:text-section-sm",
    kind: "shrink-0",
    description: "text-copy",
  },
});

export function CardGrid({ items }: { items: readonly Card[] }) {
  return (
    <ul className={`grid grid-cols-1 sm:grid-cols-2 ${layoutStyles.list}`}>
      {items.map(({ name, kind, description, meta }) => (
        <li key={name} className="flex flex-col gap-2 rounded-card border border-line bg-surface p-6">
          <div className="flex items-baseline justify-between">
            <h3 className={`font-medium ${layoutStyles.name}`}>{name}</h3>
            <span className={`font-mono text-label text-muted uppercase ${layoutStyles.kind}`}>{kind}</span>
          </div>
          <p className={`text-pretty ${layoutStyles.description}`}>{description}</p>
          <p className="font-mono text-label text-muted">{meta}</p>
        </li>
      ))}
    </ul>
  );
}
