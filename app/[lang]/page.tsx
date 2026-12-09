import { notFound } from "next/navigation";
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
      <main className="grid-bg grid min-h-[70vh] place-items-center bg-inset px-8">
        <p className="font-mono text-sm text-fg-muted">
          <span className="text-accent">seydina@github</span>:~$ {t.wip}
        </p>
      </main>
      <SiteFooter t={t.footer} />
    </>
  );
}
