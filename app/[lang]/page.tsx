import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "./dictionaries";

type Props = { params: Promise<{ lang: string }> };

// Page provisoire : les sections arrivent une par une (sous-issues de #19).
export default async function Home({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);

  return (
    <main className="grid-bg grid min-h-screen place-items-center bg-inset px-8">
      <p className="font-mono text-sm text-fg-muted">
        <span className="text-accent">seydina@github</span>:~$ {t.wip}
      </p>
    </main>
  );
}
