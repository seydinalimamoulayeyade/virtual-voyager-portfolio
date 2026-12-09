import type { CaseStudy } from "./types";

const links = (code: string, article: string) => [
  { label: code, href: "https://github.com/seydinalimamoulayeyade/justifai" },
  { label: article, href: "https://seydinalimamoulayeyade.medium.com/le-bug-qui-ma-plus-appris-que-le-sch%C3%A9ma-d-architecture-9266bb35f114" },
];

// Source : README.md et docs/architecture.md du dépôt justifai.
export const fr: CaseStudy = {
  name: "JustifAI",
  lede: "Un usager dépose un justificatif ; Textract l'extrait, le document est classé et suivi, puis l'usager est prévenu. Sans aucun serveur allumé en permanence.",
  tags: ["SERVERLESS", "EVENT-DRIVEN", "TERRAFORM", "≈ 0 $ / MOIS EN DÉMO"],
  role: "Conception & réalisation",
  period: "Juillet 2026",
  stack: "AWS · Terraform · Node.js · React",
  links: links("Code ↗", "Article ↗"),
  problem: {
    title: "Vérifier un justificatif ne devrait pas dépendre d'une personne qui trie des fichiers.",
    text: "Pièce d'identité, justificatif de domicile, attestation : chaque dépôt doit être lu, classé et suivi. L'objectif : automatiser toute la chaîne, garder un humain uniquement pour les cas ambigus, et ne payer qu'à l'usage.",
  },
};

export const en: CaseStudy = {
  name: "JustifAI",
  lede: "A user uploads a supporting document; Textract extracts it, the document is classified and tracked, then the user is notified. With no server running all the time.",
  tags: ["SERVERLESS", "EVENT-DRIVEN", "TERRAFORM", "≈ $0 / MONTH FOR A DEMO"],
  role: "Design & build",
  period: "July 2026",
  stack: "AWS · Terraform · Node.js · React",
  links: links("Code ↗", "Article (FR) ↗"),
  problem: {
    title: "Checking a supporting document shouldn't depend on someone sorting files.",
    text: "ID cards, proofs of address, certificates: every upload has to be read, classified and tracked. The goal: automate the whole chain, keep a human only for ambiguous cases, and pay only for actual use.",
  },
};
