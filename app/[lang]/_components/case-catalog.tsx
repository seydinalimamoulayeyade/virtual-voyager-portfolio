import Link from "next/link";
import { caseStudies } from "../case-studies/content";
import type { Locale } from "../dictionaries";
import type { Dictionary } from "../dictionaries/fr";
import { SectionHeading } from "./section-heading";

type Cases = Dictionary["cases"];

// Catalogue façon liste de services : tableau sur desktop, cartes empilées sur mobile.
export function CaseCatalog({ lang, t }: { lang: Locale; t: Cases }) {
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
              <CaseRow lang={lang} item={item} t={t} className={`grid gap-2 p-5 transition-colors hover:bg-surface md:items-center md:gap-4 ${columns}`} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

type RowProps = { lang: Locale; item: Cases["items"][number]; t: Cases; className: string };

// Étude de cas sur le site si elle existe, sinon dépôt ou démo dans un nouvel onglet.
function CaseRow({ lang, item, t, className }: RowProps) {
  const slug = item.name.toLowerCase();
  const internal = slug in caseStudies;
  const content = (
    <>
      <span>
        <strong className="block text-[17px]">
          {item.name} <span className="text-accent">{internal ? "→" : "↗"}</span>
        </strong>
        <span className="text-sm text-fg-muted">{item.pitch}</span>
        {!internal && <span className="sr-only"> ({t.newTab})</span>}
      </span>
      <span className="font-mono text-xs text-fg-soft">{item.domain}</span>
      <span className="font-mono text-xs text-fg-muted">{item.metrics}</span>
      <span className={`font-mono text-xs md:text-right ${item.status === "live" ? "text-success" : "text-fg-muted"}`}>
        {item.status === "live" ? "●" : "○"} {t.statusLabels[item.status]}
      </span>
    </>
  );
  return internal ? (
    <Link href={`/${lang}/case-studies/${slug}`} className={className}>
      {content}
    </Link>
  ) : (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
      {content}
    </a>
  );
}
