type JobStatus = "success" | "running" | "queued";
const job = (id: string, label: string, when: string, status: JobStatus) => ({ id, label, when, status });

type StepStatus = "done" | "running" | "queued";
const journeyStep = (when: string, title: string, detail: string, status: StepStatus) => ({ when, title, detail, status });

type CaseStatus = "live" | "code";
const caseItem = (name: string, pitch: string, domain: string, metrics: string, status: CaseStatus, href: string) => ({
  name,
  pitch,
  domain,
  metrics,
  status,
  href,
});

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
  kpis: {
    label: "Indicateurs",
    items: [
      { value: "1,4k", label: "COMMITS PUBLICS" },
      { value: "168", label: "PULL REQUESTS" },
      { value: "100+", label: "UTILISATEURS SUPPORTÉS · JOJ 2026" },
      { value: "AWS ✓", label: "CLOUD PRACTITIONER · ITSM N3" },
    ],
  },
  services: {
    eyebrow: "01 · SERVICES",
    title: "Ce que je peux mettre en production pour vous.",
    intro: "Missions freelance à distance ou à Dakar, pour startups et PME. Chaque mission se termine par une passation documentée.",
    available: "AVAILABLE",
    items: [
      {
        slug: "svc/ci-cd",
        title: "Pipeline CI/CD",
        text: "Du push au déploiement : tests, contrôle qualité, scan de sécurité et mise en production automatisée.",
        stack: "GitHub Actions · Jenkins · SonarQube · Trivy",
      },
      {
        slug: "svc/iac-aws",
        title: "Infrastructure AWS en code",
        text: "Une infrastructure décrite, versionnée et reproductible : serverless, conteneurs ou Kubernetes.",
        stack: "Terraform · Lambda · ECS/EKS · IAM",
      },
      {
        slug: "svc/observability",
        title: "Observabilité & alerting",
        text: "Métriques, tableaux de bord et alertes utiles : savoir qu'un service tombe avant vos utilisateurs.",
        stack: "Prometheus · Grafana · Alertmanager · Loki",
      },
    ],
  },
  cases: {
    eyebrow: "02 · ÉTUDES DE CAS",
    title: "Des systèmes, pas des captures d'écran.",
    newTab: "s'ouvre dans un nouvel onglet",
    columns: { service: "SERVICE", domain: "DOMAINE", metrics: "INDICATEURS", status: "STATUT" },
    statusLabels: { live: "EN LIGNE", code: "CODE" },
    items: [
      caseItem("JustifAI", "Traitement de justificatifs 100 % serverless sur AWS", "SERVERLESS · IAC", "6 modules Terraform · 4 Lambdas + DLQ", "code", "https://github.com/seydinalimamoulayeyade/justifai"),
      caseItem("devops-portfolio-mern", "Une app MERN industrialisée couche par couche", "CI/CD · DEVSECOPS", "59/59 tests · 0 CRITICAL (Trivy) · Jenkins 10 étapes", "live", "https://devops-portfolio-mern.vercel.app/"),
      caseItem("Microservices e-commerce", "De Docker Compose à AWS EKS", "KUBERNETES · AWS", "5 services · 4 bases · EKS via Terraform", "code", "https://github.com/seydinalimamoulayeyade/microservices-ecommerce"),
      caseItem("API Health Monitor", "Sondes, métriques et alertes actionnables", "OBSERVABILITÉ · SRE", "Sonde 30 s · Alertmanager → Slack", "code", "https://github.com/seydinalimamoulayeyade/api-health-monitor"),
      caseItem("ViaOps", "Apprendre le DevOps comme un vrai pipeline", "OPEN SOURCE", "9 modules + ArgoCD · ~90 min", "live", "https://seydinalimamoulayeyade.github.io/viaops/"),
      caseItem("Teranga AI", "Intelligence climatique pour le Sahel", "IA · CLIMAT", "10 pays · 9 langues · 5 algorithmes ML", "live", "https://teranga-assistant.onrender.com/"),
    ],
  },
  journey: {
    eyebrow: "03 · PARCOURS",
    title: "Du code applicatif à la production.",
    steps: [
      journeyStep("2021 – 2025", "Développeur Full Stack", "ESP Dakar, SOSEN, Écoles Au Sénégal", "done"),
      journeyStep("2025 – 2026", "Architecture & Cloud", "Edacy, AWS re/Start, AWS CCP", "done"),
      journeyStep("SEPT. – NOV. 2026", "Opérations IT", "JOJ Dakar 2026 · ITSM niveau 3", "done"),
      journeyStep("DÉC. 2026 → ● RUNNING", "DevOps · Cuberfit", "CI/CD, conteneurs, supervision", "running"),
      journeyStep("NEXT · QUEUED", "SAA-C03 → CKA", "Cap sur le SRE", "queued"),
    ],
  },
  articles: {
    eyebrow: "04 · NOTES DE TERRAIN",
    title: "Les incidents deviennent des articles.",
    newTab: "s'ouvre dans un nouvel onglet",
    profile: { label: "Tous les articles sur Medium ↗", href: "https://medium.com/@seydinalimamoulayeyade" },
    items: [
      { date: "06.07.2026", lang: "FR", title: "Le bug qui m’a plus appris que le schéma d’architecture", href: "https://seydinalimamoulayeyade.medium.com/le-bug-qui-ma-plus-appris-que-le-sch%C3%A9ma-d-architecture-9266bb35f114" },
      { date: "19.03.2025", lang: "EN", title: "GitHub commit messages", href: "https://seydinalimamoulayeyade.medium.com/github-commit-messages-b92da0d61f33" },
      { date: "05.12.2024", lang: "EN", title: "10 Essential Skills to Become an Expert Laravel Developer", href: "https://seydinalimamoulayeyade.medium.com/10-essential-skills-to-become-an-expert-laravel-developer-d8846f8b7503" },
    ],
  },
  contact: {
    prompt: "$ incident open --priority=P1",
    title: "Un système à fiabiliser ? Parlons-en.",
    text: "Mission freelance ou poste en CDI : décrivez-moi le contexte, je réponds sous 48 h.",
    freelance: { label: "Proposer une mission freelance", subject: "Mission freelance" },
    job: { label: "Discuter d'un poste (CDI)", subject: "Poste en CDI" },
    links: [
      { label: "GitHub", href: "https://github.com/seydinalimamoulayeyade" },
      { label: "LinkedIn", href: "https://linkedin.com/in/limamou-laye" },
      { label: "Medium", href: "https://medium.com/@seydinalimamoulayeyade" },
    ],
  },
  caseStudy: {
    titleSuffix: "étude de cas · Seydina Limamou Laye Yade",
    breadcrumb: "~/études-de-cas",
    role: "RÔLE",
    period: "PÉRIODE",
    stack: "STACK",
    links: "LIENS",
    navLabel: "Études de cas",
    back: "← Toutes les études de cas",
    sections: { problem: "01 · LE PROBLÈME", architecture: "02 · ARCHITECTURE", decisions: "03 · DÉCISIONS", delivered: "04 · LIVRÉ", incident: "05 · INCIDENT & LEÇON" },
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
