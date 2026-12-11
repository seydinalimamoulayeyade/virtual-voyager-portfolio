import type { MetadataRoute } from "next";
import { caseStudySlugs } from "./[lang]/case-studies/content";
import { locales } from "./[lang]/dictionaries";
import { siteUrl } from "./[lang]/seo";

// Chaque page existe en FR et en EN : on déclare les deux versions l'une pour l'autre.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...caseStudySlugs.map((slug) => `/case-studies/${slug}`)];
  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: `${siteUrl}/${lang}${path}`,
      changeFrequency: "monthly" as const,
      priority: path ? 0.8 : 1,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${path}`])) },
    })),
  );
}
