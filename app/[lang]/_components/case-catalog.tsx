import type { Dictionary } from "../dictionaries/fr";
import { SectionHeading } from "./section-heading";

type Cases = Dictionary["cases"];

// Catalogue façon liste de services : tableau sur desktop, cartes empilées sur mobile.
export function CaseCatalog({ t }: { t: Cases }) {
  const columns = "md:grid-cols-[2.2fr_1.4fr_2.4fr_1fr]";

  return (
    <section id="cases" aria-labelledby="cases-title" className="mx-auto max-w-[1240px] scroll-mt-6 px-8 pt-18 pb-10">
      <SectionHeading id="cases-title" eyebrow={t.eyebrow} title={t.title} />
      <div className="mt-10 overflow-hidden rounded-[10px] border border-line">
        <div aria-hidden="true" className={`hidden gap-4 border-b border-line bg-surface px-5 py-3 font-mono text-[11px] tracking-[.1em] text-fg-muted md:grid ${columns}`}>
          <span>{t.columns.service}</span>
          <span>{t.columns.domain}</span>
          <span>{t.columns.metrics}</span>
          <span className="text-right">{t.columns.status}</span>
        </div>
        <ul>
          {t.items.map((item) => (
            <li key={item.name} className="border-b border-line-muted last:border-b-0">
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`grid gap-2 p-5 transition-colors hover:bg-surface md:items-center md:gap-4 ${columns}`}
              >
                <span>
                  <strong className="block text-[17px]">
                    {item.name} <span className="text-accent">↗</span>
                  </strong>
                  <span className="text-sm text-fg-muted">{item.pitch}</span>
                  <span className="sr-only"> ({t.newTab})</span>
                </span>
                <span className="font-mono text-xs text-fg-soft">{item.domain}</span>
                <span className="font-mono text-xs text-fg-muted">{item.metrics}</span>
                <span className={`font-mono text-xs md:text-right ${item.status === "live" ? "text-success" : "text-fg-muted"}`}>
                  {item.status === "live" ? "●" : "○"} {t.statusLabels[item.status]}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
