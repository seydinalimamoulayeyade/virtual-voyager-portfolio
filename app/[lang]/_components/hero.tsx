import type { Dictionary } from "../dictionaries/fr";
import { CareerPipeline } from "./career-pipeline";

type Props = { t: Dictionary["hero"]; pipeline: Dictionary["pipeline"] };

export function Hero({ t, pipeline }: Props) {
  return (
    <section id="top" className="grid-bg border-b border-line-muted bg-inset">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-14 px-8 pt-18 pb-20">
        <div className="min-w-0 flex-[999_1_560px]">
          <p className="mb-7 inline-flex flex-wrap items-center gap-x-3.5 gap-y-1 rounded-xl border border-accent/40 bg-accent/10 px-3.5 py-2 font-mono text-xs tracking-[.08em] text-accent-bright sm:rounded-full">
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-success" />
              {t.status}
            </span>
            <span className="text-fg-muted">{t.location}</span>
          </p>
          <p className="mb-1.5 font-mono text-[15px] text-fg-muted">
            <span className="text-accent">seydina@github</span>:~$ whoami
          </p>
          <h1 className="text-[clamp(48px,6vw,84px)] leading-[1.02] font-extrabold tracking-[-0.045em]">
            {t.name}
            <span aria-hidden="true" className="animate-blink font-mono font-normal text-accent">
              _
            </span>
          </h1>
          <p className="mt-7 max-w-[620px] text-xl leading-normal text-fg-muted">
            <strong className="font-semibold text-fg">{t.role}</strong> {t.pitch}
          </p>
          <div className="mt-9 flex flex-wrap gap-3 text-[15px]">
            <a href="#cases" className="rounded-md bg-accent px-5.5 py-3.5 font-bold text-accent-ink transition-colors hover:bg-accent-bright">
              {t.ctaPrimary}
            </a>
            <a href="#services" className="rounded-md border border-line bg-surface px-5.5 py-3.5 font-semibold transition-colors hover:border-accent">
              {t.ctaSecondary}
            </a>
          </div>
        </div>
        <CareerPipeline t={pipeline} />
      </div>
    </section>
  );
}
