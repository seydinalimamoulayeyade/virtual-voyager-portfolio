import type { Dictionary } from "../dictionaries/fr";

type Pipeline = Dictionary["pipeline"];
type Status = Pipeline["jobs"][number]["status"];

const jobColor: Record<Status, string> = {
  success: "text-fg",
  running: "text-attention",
  queued: "text-fg-muted",
};

// Toutes les icônes occupent la même case de 16 px pour aligner les libellés.
function StatusIcon({ status }: { status: Status }) {
  return (
    <span aria-hidden="true" className="grid size-4 shrink-0 place-items-center">
      {status === "success" && (
        <span className="grid size-4 place-items-center rounded-full bg-success text-[11px] font-bold text-canvas">✓</span>
      )}
      {status === "running" && <span className="size-3 animate-spin rounded-full border-2 border-attention/25 border-t-attention" />}
      {status === "queued" && <span className="size-3 rounded-full border-2 border-dashed border-fg-muted" />}
    </span>
  );
}

// Le parcours présenté comme un workflow GitHub Actions, comme sur le profil GitHub.
export function CareerPipeline({ t }: { t: Pipeline }) {
  const running = t.jobs.filter((job) => job.status === "running").length;

  return (
    <section aria-label={t.label} className="min-w-0 flex-[1_1_380px] overflow-hidden rounded-xl border border-line bg-canvas shadow-2xl shadow-black/50">
      <div className="flex items-center justify-between border-b border-line-muted bg-surface px-4 py-3 font-mono text-xs text-fg-muted">
        <span>
          <strong className="text-fg">▸ {t.file}</strong> · {t.trigger}
        </span>
        <span className="text-attention">
          ● {running} {t.statusLabels.running}
        </span>
      </div>
      <ol className="px-4 pt-2 pb-3.5 font-mono text-[13px]">
        {t.jobs.map((job) => (
          <li key={job.id} className="flex items-center gap-3 border-b border-line-muted py-2.5 last:border-b-0">
            <StatusIcon status={job.status} />
            <strong className={`w-16 ${jobColor[job.status]}`}>{job.id}</strong>
            <span className="flex-1 font-sans text-sm text-fg-soft">{job.label}</span>
            <span className="text-[11px] text-fg-muted">{job.when}</span>
            <span className="sr-only">{t.statusLabels[job.status]}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
