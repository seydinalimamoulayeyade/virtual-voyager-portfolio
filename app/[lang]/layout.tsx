import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale, locales } from "./dictionaries";
import { localizedMetadata, siteUrl } from "./seo";
import "./control-plane.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

// Seules /fr et /en existent : toute autre langue renvoie une 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = await getDictionary(lang);
  return {
    metadataBase: new URL(siteUrl),
    ...localizedMetadata({ lang, path: "", title: t.meta.title, description: t.meta.description }),
    // Non indexé tant que la refonte n'a pas remplacé le site actuel (voir #31).
    robots: { index: false, follow: false },
  };
}

export const viewport: Viewport = { themeColor: "#0d1117", colorScheme: "dark" };

export default async function LangLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={lang} className={`${inter.variable} ${mono.variable}`}>
      <body className="bg-canvas font-sans text-fg antialiased">{children}</body>
    </html>
  );
}
