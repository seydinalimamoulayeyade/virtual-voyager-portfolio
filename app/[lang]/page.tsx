import { notFound } from "next/navigation";
import { CaseCatalog } from "./_components/case-catalog";
import { Contact } from "./_components/contact";
import { FieldNotes } from "./_components/field-notes";
import { Hero } from "./_components/hero";
import { JourneySection } from "./_components/journey";
import { KpiStrip } from "./_components/kpi-strip";
import { Services } from "./_components/services";
import { SiteFooter } from "./_components/site-footer";
import { SiteHeader } from "./_components/site-header";
import { getDictionary, hasLocale } from "./dictionaries";

type Props = { params: Promise<{ lang: string }> };

// Les sections arrivent une par une (sous-issues de #19).
export default async function Home({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);

  return (
    <>
      <SiteHeader lang={lang} t={t.header} />
      <main>
        <Hero t={t.hero} pipeline={t.pipeline} />
        <KpiStrip t={t.kpis} />
        <Services t={t.services} />
        <CaseCatalog lang={lang} t={t.cases} />
        <JourneySection t={t.journey} />
        <FieldNotes t={t.articles} />
        <Contact t={t.contact} />
      </main>
      <SiteFooter t={t.footer} />
    </>
  );
}
