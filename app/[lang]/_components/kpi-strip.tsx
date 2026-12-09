import type { Dictionary } from "../dictionaries/fr";

// Uniquement des chiffres vérifiables (stats GitHub, mission JOJ, certifications).
export function KpiStrip({ t }: { t: Dictionary["kpis"] }) {
  return (
    <section aria-label={t.label} className="border-b border-line-muted">
      <dl className="mx-auto grid max-w-[1240px] grid-cols-2 px-8 lg:grid-cols-4">
        {t.items.map((kpi) => (
          <div key={kpi.label} className="flex flex-col border-line-muted py-7 pr-6 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0">
            <dt className="mt-1 font-mono text-xs tracking-[.06em] text-fg-muted">{kpi.label}</dt>
            <dd className="order-first text-[34px] font-bold tracking-[-0.02em]">{kpi.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
