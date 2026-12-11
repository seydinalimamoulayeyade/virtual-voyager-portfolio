import Link from "next/link";
import type { Locale } from "../dictionaries";
import { locales } from "../dictionaries";
import type { Dictionary } from "../dictionaries/fr";

type Props = { lang: Locale; t: Dictionary["header"] };

export function SiteHeader({ lang, t }: Props) {
  return (
    <header className="border-b border-line-muted bg-inset">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-8 gap-y-4 px-8 py-3.5">
        <Link href={`/${lang}`} className="flex items-center gap-2.5 font-mono text-[15px] font-bold">
          <span aria-hidden="true" className="size-[9px] animate-pulse rounded-full bg-success" />
          virtual.voyager
        </Link>

        <nav aria-label={t.navLabel} className="flex flex-auto flex-wrap gap-x-6 gap-y-1 font-mono text-[13px] tracking-wide">
          {t.links.map((link) => (
            <a key={link.href} href={`/${lang}${link.href}`} className="text-fg-muted transition-colors hover:text-accent-bright">
              /{link.label}
            </a>
          ))}
        </nav>

        <div role="group" aria-label={t.langLabel} className="flex overflow-hidden rounded-md border border-line font-mono text-xs">
          {locales.map((code) => (
            <Link
              key={code}
              href={`/${code}`}
              hrefLang={code}
              aria-current={code === lang ? "true" : undefined}
              className={
                code === lang
                  ? "bg-accent px-3 py-2 font-bold text-accent-ink"
                  : "px-3 py-2 text-fg-muted transition-colors hover:text-fg"
              }
            >
              {code.toUpperCase()}
            </Link>
          ))}
        </div>

        <a
          href="/cv-seydina-limamou-laye-yade.pdf"
          className="rounded-md border border-line bg-surface px-3.5 py-2.5 font-mono text-xs font-bold tracking-wider transition-colors hover:border-accent"
        >
          {t.cv}
        </a>
      </div>
    </header>
  );
}
