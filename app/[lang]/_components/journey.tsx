import type { Dictionary } from "../dictionaries/fr";
import { SectionHeading } from "./section-heading";

type Journey = Dictionary["journey"];

const cardStyle: Record<Journey["steps"][number]["status"], string> = {
  done: "border-line bg-surface",
  running: "border-attention bg-surface",
  queued: "border-dashed border-line",
};

export function JourneySection({ t }: { t: Journey }) {
  return (
    <section id="journey" aria-labelledby="journey-title" className="mx-auto max-w-[1240px] scroll-mt-6 px-8 pt-18 pb-10">
      <SectionHeading id="journey-title" eyebrow={t.eyebrow} title={t.title} />
      <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {t.steps.map((step) => (
          <li key={step.title} className={`rounded-lg border p-4.5 ${cardStyle[step.status]}`}>
            <p className={`font-mono text-[11px] ${step.status === "running" ? "text-attention" : "text-fg-muted"}`}>{step.when}</p>
            <p className="mt-1.5 mb-1 font-bold">{step.title}</p>
            <p className="text-sm text-fg-muted">{step.detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
