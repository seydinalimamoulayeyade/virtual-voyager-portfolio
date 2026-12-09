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
  architecture: Section & {
    caption: string;
    user: string;
    nodes: Record<"user" | "api" | "upload" | "s3" | "process" | "textract" | "dynamo" | "sqs" | "notify" | "admin" | "watch", string>;
    edges: Record<"created" | "status" | "message" | "ocr" | "review", string>;
  };
  decisions: { title: string; items: { id: string; title: string; text: string }[] };
  delivered: { title: string; items: string[]; next: string };
  // `lang` : langue de l'article, annoncée aux lecteurs d'écran quand elle diffère de la page.
  incident: { error: string; title: string; lang: "fr" | "en"; text: string; cta: string; href: string };
};
