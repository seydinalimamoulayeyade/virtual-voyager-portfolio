type JobStatus = "success" | "running" | "queued";
const job = (id: string, label: string, when: string, status: JobStatus) => ({ id, label, when, status });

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
