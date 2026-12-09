type Section = { title: string; text: string };

// Contenu d'une étude de cas dans une langue ; chaque étude fournit une version FR et une version EN.
export type CaseStudy = {
  name: string;
  lede: string;
  tags: string[];
  role: string;
  period: string;
  stack: string;
  links: { label: string; href: string }[];
  problem: Section;
};
