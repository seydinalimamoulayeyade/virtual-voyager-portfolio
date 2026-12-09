type JobStatus = "success" | "running" | "queued";
const job = (id: string, label: string, when: string, status: JobStatus) => ({ id, label, when, status });

// Texte de référence : la version anglaise doit avoir exactement les mêmes clés.
export const fr = {
  meta: {
    title: "Seydina Limamou Laye Yade — Cloud & DevOps Engineer",
    description:
      "Cloud & DevOps Engineer à Dakar : pipelines CI/CD, infrastructure AWS en code et observabilité. Missions freelance et postes en CDI.",
  },
  header: {
    navLabel: "Navigation principale",
    langLabel: "Langue",
    cv: "CV.PDF ↓",
    links: [
      { href: "#services", label: "services" },
      { href: "#cases", label: "études-de-cas" },
      { href: "#journey", label: "parcours" },
      { href: "#articles", label: "articles" },
      { href: "#contact", label: "contact" },
    ],
  },
  footer: { copyright: "© 2026 Seydina Limamou Laye Yade · Dakar, Sénégal" },
  hero: {
    status: "EN POSTE · OUVERT CDI & FREELANCE",
    location: "DAKAR · UTC+0",
    name: "Seydina Limamou Laye Yade",
    role: "Cloud & DevOps Engineer.",
    pitch:
      "J'automatise l'infrastructure, je fiabilise les déploiements et je rends les systèmes observables — du premier commit jusqu'à la production.",
    ctaPrimary: "Voir les études de cas →",
    ctaSecondary: "Travailler ensemble",
  },
  pipeline: {
    label: "Parcours présenté comme un pipeline",
    file: "career.yml",
    trigger: "on: push",
    statusLabels: { success: "réussi", running: "en cours", queued: "en attente" },
    jobs: [
      job("build", "Licence GL · ESP Dakar", "2021–24", "success"),
      job("train", "AWS re/Start", "2026", "success"),
      job("certify", "AWS CCP · ITSM N3", "2026", "success"),
      job("deploy", "JOJ Dakar 2026", "sept–nov", "success"),
      job("run", "DevOps · Cuberfit", "en cours", "running"),
      job("next", "SAA-C03 → CKA", "2027", "queued"),
    ],
  },
};

export type Dictionary = typeof fr;
