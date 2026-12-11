import type { Metadata } from "next";
import { locales, type Locale } from "./dictionaries";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://virtual-voyager-portfolio.vercel.app";

const ogLocale: Record<Locale, string> = { fr: "fr_SN", en: "en_US" };

type Page = { lang: Locale; path: string; title: string; description: string };

// URL canonique, versions linguistiques (hreflang) et Open Graph d'une page.
// `path` est le chemin sans la langue : "" pour l'accueil, "/case-studies/justifai"…
export function localizedMetadata({ lang, path, title, description }: Page): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: `/${lang}${path}`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])), "x-default": `/fr${path}` },
    },
    openGraph: { type: "website", title, description, url: `/${lang}${path}`, locale: ogLocale[lang], siteName: "Seydina Limamou Laye Yade" },
  };
}
