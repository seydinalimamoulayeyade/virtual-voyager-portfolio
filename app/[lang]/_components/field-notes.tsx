import type { Dictionary } from "../dictionaries/fr";
import { SectionHeading } from "./section-heading";

export function FieldNotes({ t }: { t: Dictionary["articles"] }) {
  return (
    <section id="articles" aria-labelledby="articles-title" className="mx-auto max-w-[1240px] scroll-mt-6 px-8 pt-18 pb-10">
      <SectionHeading id="articles-title" eyebrow={t.eyebrow} title={t.title} />
      <ul className="mt-7 border-t border-line">
        {t.items.map((article) => (
          <li key={article.href} className="border-b border-line-muted">
            <a
              href={article.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-wrap items-baseline gap-x-6 gap-y-2 py-5 transition-colors hover:text-accent-bright"
            >
              <span className="w-28 font-mono text-xs text-fg-muted">
                {article.date} · {article.lang}
              </span>
              <span lang={article.lang.toLowerCase()} className="flex-[1_1_400px] text-[19px] font-semibold">
                {article.title}
              </span>
              <span aria-hidden="true" className="hidden text-accent sm:inline">↗</span>
              <span className="sr-only">({t.newTab})</span>
            </a>
          </li>
        ))}
      </ul>
      <a href={t.profile.href} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block font-mono text-sm text-accent hover:text-accent-bright">
        {t.profile.label}
      </a>
    </section>
  );
}
