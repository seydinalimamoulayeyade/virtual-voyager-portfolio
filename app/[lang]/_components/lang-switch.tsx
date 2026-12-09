"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "../dictionaries";

// `locales` arrive en prop depuis le serveur : importer les dictionnaires ici
// les enverrait tous dans le JavaScript du navigateur.
type Props = { lang: Locale; locales: Locale[]; label: string };

// Même page dans l'autre langue : seul le premier segment de l'URL change.
export function LangSwitch({ lang, locales, label }: Props) {
  const rest = usePathname().split("/").slice(2).join("/");

  return (
    <div role="group" aria-label={label} className="flex overflow-hidden rounded-md border border-line font-mono text-xs">
      {locales.map((code) => (
        <Link
          key={code}
          href={`/${code}${rest ? `/${rest}` : ""}`}
          hrefLang={code}
          lang={code}
          aria-current={code === lang ? "true" : undefined}
          className={code === lang ? "bg-accent px-3 py-2 font-bold text-accent-ink" : "px-3 py-2 text-fg-muted transition-colors hover:text-fg"}
        >
          {code.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
