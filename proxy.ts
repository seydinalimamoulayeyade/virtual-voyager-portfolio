import { NextResponse, type NextRequest } from "next/server";

// Doit rester aligné sur app/[lang]/dictionaries.ts (importer les dictionnaires ici alourdirait le proxy).
const locales = ["fr", "en"];
const defaultLocale = "fr";

// « fr-FR,fr;q=0.9,en;q=0.8 » → première langue disponible par ordre de préférence, sinon le français.
function preferredLocale(header: string | null) {
  const ranked = (header ?? "")
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.slice(0, 2).toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  return ranked.find(({ lang }) => locales.includes(lang))?.lang ?? defaultLocale;
}

// La racine redirige vers /fr ou /en selon la langue du navigateur.
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request.headers.get("accept-language"))}`;
  const response = NextResponse.redirect(url, 307);
  response.headers.set("Vary", "Accept-Language");
  return response;
}

export const config = { matcher: ["/"] };
