import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "../../_components/site-footer";
import { SiteHeader } from "../../_components/site-header";
import { getDictionary, hasLocale, locales } from "../../dictionaries";
import { localizedMetadata } from "../../seo";
import { caseStudies, caseStudySlugs } from "../content";
import { ArchitectureDiagram } from "./architecture-diagram";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => caseStudySlugs.map((slug) => ({ lang, slug })));
}

async function load(params: Props["params"]) {
  const { lang, slug } = await params;
  const study = hasLocale(lang) ? caseStudies[slug]?.[lang] : undefined;
  if (!hasLocale(lang) || !study) notFound();
  return { lang, study, t: await getDictionary(lang) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, study, t } = await load(params);
  const { slug } = await params;
  const title = `${study.name} — ${t.caseStudy.titleSuffix}`;
  return localizedMetadata({ lang, path: `/case-studies/${slug}`, title, description: study.lede });
}

type SectionProps = { eyebrow: string; title: string; lang?: string; children?: React.ReactNode };

function Section({ eyebrow, title, lang, children }: SectionProps) {
  return (
    <section className="flex flex-wrap gap-x-16 gap-y-6 pt-20">
      <p className="flex-[1_1_220px] font-mono text-[13px] tracking-[.1em] text-accent">{eyebrow}</p>
      <div className="min-w-0 flex-[999_1_560px]">
        <h2 lang={lang} className="text-[clamp(28px,3vw,36px)] leading-[1.15] font-bold tracking-[-0.03em]">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { lang, study, t } = await load(params);
  const c = t.caseStudy;
  const facts = [
    { label: c.role, value: study.role },
    { label: c.period, value: study.period },
    { label: c.stack, value: study.stack },
  ];

  return (
    <>
      <SiteHeader lang={lang} t={t.header} />
      <main>
        <header className="grid-bg border-b border-line-muted bg-inset">
          <div className="mx-auto max-w-[1240px] px-8 pt-14 pb-16">
            <p className="font-mono text-[13px] text-fg-muted">
              <Link href={`/${lang}#cases`} className="text-accent hover:text-accent-bright">
                {c.breadcrumb}
              </Link>{" "}
              / {study.name.toLowerCase()}
            </p>
            <h1 className="mt-4 text-[clamp(48px,6vw,80px)] leading-[1.02] font-extrabold tracking-[-0.045em]">{study.name}</h1>
            <p className="mt-4 max-w-[720px] text-[22px] leading-[1.45] text-fg-muted">{study.lede}</p>
            <ul className="mt-7 flex flex-wrap gap-2 font-mono text-xs tracking-[.06em]">
              {study.tags.map((tag, i) => (
                <li key={tag} className={`rounded-full border px-3 py-1.5 ${i === 0 ? "border-accent/40 bg-accent/10 text-accent-bright" : "border-line text-fg-soft"}`}>
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </header>

        <dl className="mx-auto grid max-w-[1240px] gap-y-2 border-b border-line-muted px-8 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="py-2">
              <dt className="font-mono text-[11px] tracking-[.1em] text-fg-muted">{fact.label}</dt>
              <dd className="mt-1.5 font-semibold">{fact.value}</dd>
            </div>
          ))}
          <div className="py-2">
            <dt className="font-mono text-[11px] tracking-[.1em] text-fg-muted">{c.links}</dt>
            <dd className="mt-1.5 flex gap-4 font-semibold">
              {study.links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent-bright">
                  {link.label}
                </a>
              ))}
            </dd>
          </div>
        </dl>

        <div className="mx-auto max-w-[1240px] px-8">
          <Section eyebrow={c.sections.problem} title={study.problem.title}>
            <p className="mt-5 max-w-[760px] text-lg text-fg-muted">{study.problem.text}</p>
          </Section>
          <Section eyebrow={c.sections.architecture} title={study.architecture.title}>
            <p className="mt-5 max-w-[760px] text-lg text-fg-muted">{study.architecture.text}</p>
          </Section>
          <ArchitectureDiagram t={study.architecture} />
          <Section eyebrow={c.sections.decisions} title={study.decisions.title} />
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {study.decisions.items.map((adr) => (
              <article key={adr.id} className="rounded-[10px] border border-line bg-surface p-5.5">
                <p className="font-mono text-xs text-fg-muted">{adr.id}</p>
                <h3 className="my-2 text-[19px] font-bold">{adr.title}</h3>
                <p className="text-[15px] text-fg-muted">{adr.text}</p>
              </article>
            ))}
          </div>
          <Section eyebrow={c.sections.delivered} title={study.delivered.title}>
            <ul className="mt-6 overflow-hidden rounded-[10px] border border-line">
              {study.delivered.items.map((item) => (
                <li key={item} className="flex gap-3 border-b border-line-muted px-5 py-3.5">
                  <span aria-hidden="true" className="font-bold text-success">✓</span>
                  {item}
                </li>
              ))}
              <li className="flex gap-3 px-5 py-3.5 text-fg-muted">
                <span aria-hidden="true">○</span>
                {study.delivered.next}
              </li>
            </ul>
          </Section>
          <Section eyebrow={c.sections.incident} title={study.incident.title} lang={study.incident.lang}>
            <a href={study.incident.href} target="_blank" rel="noopener noreferrer" className="mt-6 block rounded-[10px] border border-attention/40 bg-attention/5 p-7 hover:border-attention">
              <p className="font-mono text-[13px] text-attention">✕ {study.incident.error}</p>
              <p className="mt-3 text-fg-muted">
                {study.incident.text} <span className="text-accent">{study.incident.cta}</span>
              </p>
            </a>
          </Section>
          <nav aria-label={c.navLabel} className="mt-24 border-t border-line-muted pt-7 pb-24 font-mono text-sm">
            <Link href={`/${lang}#cases`} className="text-fg-muted hover:text-fg">
              {c.back}
            </Link>
          </nav>
        </div>
      </main>
      <SiteFooter t={t.footer} />
    </>
  );
}
