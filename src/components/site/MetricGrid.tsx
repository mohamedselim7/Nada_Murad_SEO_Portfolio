import type { Project } from "@/data/projects";

export function MetricGrid({ metrics, compact = false }: { metrics: Project["metrics"]; compact?: boolean }) {
  const items = [
    { label: "Total clicks", value: metrics.clicks },
    { label: "Total impressions", value: metrics.impressions },
    { label: "Average CTR", value: metrics.ctr },
    { label: "Average position", value: metrics.position },
  ];
  return (
    <dl className={`grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border ${compact ? "" : "sm:grid-cols-4"}`}>
      {items.map((m) => (
        <div key={m.label} className="bg-card px-4 py-4 sm:px-5">
          <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{m.label}</dt>
          <dd className={`mt-1 font-display font-semibold text-primary ${compact ? "text-2xl" : "text-3xl sm:text-4xl"}`}>
            {m.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
