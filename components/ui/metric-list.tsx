import { byLayout } from "@/lib/theme";

type Metric = { value: string; label: string };

const layoutStyles = byLayout({
  column: { list: "flex flex-col gap-6 sm:grid sm:grid-cols-3", item: "gap-1.5" },
  grid: {
    list: "grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-4",
    item: "gap-2 rounded-card border border-line bg-surface p-6",
  },
});

export function MetricList({ items }: { items: readonly Metric[] }) {
  return (
    <dl className={layoutStyles.list}>
      {items.map(({ value, label }) => (
        <div key={label} className={`flex flex-col-reverse justify-end ${layoutStyles.item}`}>
          <dt className="font-mono text-label text-muted uppercase">{label}</dt>
          <dd data-display className="text-metric-sm font-light sm:text-metric">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
