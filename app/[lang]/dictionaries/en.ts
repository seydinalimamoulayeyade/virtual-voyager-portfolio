import type { Dictionary } from "./fr";

// Typé sur la version française : une clé manquante ou en trop casse la compilation.
export const en: Dictionary = {
  meta: {
    title: "Seydina Limamou Laye Yade — Cloud & DevOps Engineer",
    description:
      "Cloud & DevOps Engineer based in Dakar: CI/CD pipelines, AWS infrastructure as code and observability. Freelance missions and full-time roles.",
  },
  header: {
    navLabel: "Main navigation",
    langLabel: "Language",
    cv: "CV.PDF ↓",
    links: [
      { href: "#services", label: "services" },
      { href: "#cases", label: "case-studies" },
      { href: "#journey", label: "journey" },
      { href: "#articles", label: "articles" },
      { href: "#contact", label: "contact" },
    ],
  },
  footer: { copyright: "© 2026 Seydina Limamou Laye Yade · Dakar, Senegal" },
  wip: "New version under construction.",
};
