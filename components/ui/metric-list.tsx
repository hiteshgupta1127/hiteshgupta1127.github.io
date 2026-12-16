import { theme } from "@/lib/theme";

type Metric = { value: string; label: string };

export function MetricList({ items }: { items: readonly Metric[] }) {
  if (theme.grid) {
    return (
      <dl className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-4">
        {items.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse gap-2 rounded-card border border-line bg-surface p-6">
            <dt className="font-mono text-label text-muted uppercase">{label}</dt>
            <dd data-display className="text-metric-sm font-light sm:text-metric">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    );
  }

  return (
    <dl className="flex flex-col gap-6 sm:grid sm:grid-cols-3">
      {items.map(({ value, label }) => (
        <div key={label} className="flex flex-col-reverse gap-1.5">
          <dt className="font-mono text-label text-muted uppercase">{label}</dt>
          <dd data-display className="text-metric-sm font-light sm:text-metric">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
