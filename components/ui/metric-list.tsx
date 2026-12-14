type Metric = { value: string; label: string };

import { theme } from "@/lib/theme";

export function MetricList({ items }: { items: readonly Metric[] }) {
  if (theme.after) {
    return (
      <dl className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-4">
        {items.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse gap-2 rounded-card border border-line bg-surface p-6">
            <dt className="font-mono text-label text-muted uppercase">{label}</dt>
            <dd className="text-metric-sm font-light sm:text-metric">{value}</dd>
          </div>
        ))}
      </dl>
    );
  }

  return (
    <dl className="flex flex-wrap gap-x-8 gap-y-6 sm:grid sm:grid-cols-3 sm:gap-6">
      {items.map(({ value, label }) => (
        <div key={label} className="flex flex-col-reverse gap-1.5">
          <dt className="font-mono text-label text-muted uppercase">{label}</dt>
          <dd className="text-metric-sm font-light sm:text-metric">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
