import type { CaseStudy } from "./types";

const ARTICLE = "https://seydinalimamoulayeyade.medium.com/le-bug-qui-ma-plus-appris-que-le-sch%C3%A9ma-d-architecture-9266bb35f114";

const links = (code: string, article: string) => [
  { label: code, href: "https://github.com/seydinalimamoulayeyade/justifai" },
  { label: article, href: ARTICLE },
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
  architecture: {
    title: "Event-driven, de bout en bout.",
    text: "Le fichier ne transite jamais par une Lambda : il part directement dans S3, et c'est le dépôt lui-même qui déclenche le traitement.",
    caption: "Encadré vert : fonction Lambda · 6 modules Terraform : storage, messaging, auth, compute, api, monitoring",
    user: "Usager / Admin",
    nodes: {
      user: "React · Cognito", api: "authorizer JWT", upload: "URL S3 présignée", s3: "justificatifs privés",
      process: "classement · statut", textract: "OCR · champs clés", dynamo: "statut · index par statut", sqs: "découplage · retry",
      notify: "e-mail à l'usager", admin: "revue des cas REVIEW", watch: "alarmes : erreurs Lambda · profondeur DLQ",
    },
    edges: { created: "ObjectCreated", status: "statut", message: "message", ocr: "OCR", review: "revue" },
  },
  decisions: {
    title: "Quatre choix, et ce qu'ils évitent.",
    items: [
      { id: "ADR-01", title: "URL S3 présignée", text: "Plutôt qu'un upload via Lambda : moins cher, pas de plafond de 6 Mo d'API Gateway, et un front découplé du traitement." },
      { id: "ADR-02", title: "SQS avant la notification", text: "Un e-mail qui échoue ne bloque jamais le traitement : nouvelle tentative automatique, puis Dead Letter Queue." },
      { id: "ADR-03", title: "DynamoDB à la demande", text: "Aucune capacité à provisionner, un coût nul au repos, et un index par statut pour la revue admin." },
      { id: "ADR-04", title: "IAM au moindre privilège", text: "Chaque Lambda a son propre rôle, limité à ses actions ; buckets privés et chiffrement au repos." },
    ],
  },
  delivered: {
    title: "Ce qui fonctionne aujourd'hui.",
    items: [
      "Infrastructure en 6 modules Terraform réutilisables",
      "Authentification Cognito et authorizer JWT devant l'API",
      "Alarmes CloudWatch : erreurs des Lambdas et profondeur de la DLQ",
      "Dashboard admin pour revoir les documents en statut REVIEW",
      "CI GitHub Actions : terraform fmt/validate, vérification Node, build du front",
    ],
    next: "Prochaine étape : CloudFront, Route 53 et ACM devant le front",
  },
  incident: {
    error: "UnsupportedDocumentException",
    title: "Le bug qui m'a plus appris que le schéma d'architecture",
    lang: "fr",
    text: "Le retour d'expérience complet sur cet échec de Textract, publié sur Medium.",
    cta: "Lire l'article ↗",
    href: ARTICLE,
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
  architecture: {
    title: "Event-driven, end to end.",
    text: "The file never goes through a Lambda: it goes straight to S3, and the upload itself triggers the processing.",
    caption: "Green border: Lambda function · 6 Terraform modules: storage, messaging, auth, compute, api, monitoring",
    user: "User / Admin",
    nodes: {
      user: "React · Cognito", api: "JWT authorizer", upload: "presigned S3 URL", s3: "private documents",
      process: "classification · status", textract: "OCR · key fields", dynamo: "status · status index", sqs: "decoupling · retry",
      notify: "e-mail to the user", admin: "REVIEW cases", watch: "alarms: Lambda errors · DLQ depth",
    },
    edges: { created: "ObjectCreated", status: "status", message: "message", ocr: "OCR", review: "review" },
  },
  decisions: {
    title: "Four choices, and what they avoid.",
    items: [
      { id: "ADR-01", title: "Presigned S3 URL", text: "Instead of uploading through a Lambda: cheaper, no 6 MB API Gateway limit, and a front end decoupled from processing." },
      { id: "ADR-02", title: "SQS before notification", text: "A failing e-mail never blocks processing: automatic retries, then a Dead Letter Queue." },
      { id: "ADR-03", title: "On-demand DynamoDB", text: "No capacity to provision, zero cost at rest, and a status index for the admin review." },
      { id: "ADR-04", title: "Least-privilege IAM", text: "Each Lambda has its own role, limited to its actions; private buckets and encryption at rest." },
    ],
  },
  delivered: {
    title: "What works today.",
    items: [
      "Infrastructure split into 6 reusable Terraform modules",
      "Cognito authentication and a JWT authorizer in front of the API",
      "CloudWatch alarms: Lambda errors and DLQ depth",
      "Admin dashboard to review documents in REVIEW status",
      "GitHub Actions CI: terraform fmt/validate, Node checks, front-end build",
    ],
    next: "Next step: CloudFront, Route 53 and ACM in front of the web app",
  },
  incident: {
    error: "UnsupportedDocumentException",
    title: "Le bug qui m'a plus appris que le schéma d'architecture",
    lang: "fr",
    text: "A full write-up of this Textract failure, published on Medium (in French).",
    cta: "Read the article ↗",
    href: ARTICLE,
  },
};
