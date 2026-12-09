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
  hero: {
    status: "EMPLOYED · OPEN TO FULL-TIME & FREELANCE",
    location: "DAKAR · UTC+0",
    name: "Seydina Limamou Laye Yade",
    role: "Cloud & DevOps Engineer.",
    pitch:
      "I automate infrastructure, make deployments reliable and make systems observable — from the first commit all the way to production.",
    ctaPrimary: "See case studies →",
    ctaSecondary: "Work together",
  },
  pipeline: {
    label: "Career shown as a pipeline",
    file: "career.yml",
    trigger: "on: push",
    statusLabels: { success: "succeeded", running: "running", queued: "queued" },
    jobs: [
      { id: "build", label: "BSc Software Eng. · ESP Dakar", when: "2021–24", status: "success" },
      { id: "train", label: "AWS re/Start", when: "2026", status: "success" },
      { id: "certify", label: "AWS CCP · ITSM L3", when: "2026", status: "success" },
      { id: "deploy", label: "Dakar 2026 Youth Olympics", when: "Sep–Nov", status: "success" },
      { id: "run", label: "DevOps · Cuberfit", when: "ongoing", status: "running" },
      { id: "next", label: "SAA-C03 → CKA", when: "2027", status: "queued" },
    ],
  },
};
