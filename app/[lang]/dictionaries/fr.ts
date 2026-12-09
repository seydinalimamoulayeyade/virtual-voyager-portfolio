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
  wip: "Nouvelle version en construction.",
};

export type Dictionary = typeof fr;
