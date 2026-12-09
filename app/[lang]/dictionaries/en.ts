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
  kpis: {
    label: "Key figures",
    items: [
      { value: "1.4k", label: "PUBLIC COMMITS" },
      { value: "168", label: "PULL REQUESTS" },
      { value: "100+", label: "USERS SUPPORTED · DAKAR 2026" },
      { value: "AWS ✓", label: "CLOUD PRACTITIONER · ITSM L3" },
    ],
  },
  services: {
    eyebrow: "01 · SERVICES",
    title: "What I can ship to production for you.",
    intro: "Freelance missions, remote or in Dakar, for startups and SMEs. Every mission ends with a documented handover.",
    available: "AVAILABLE",
    items: [
      {
        slug: "svc/ci-cd",
        title: "CI/CD pipeline",
        text: "From push to deploy: tests, quality gates, security scanning and automated releases.",
        stack: "GitHub Actions · Jenkins · SonarQube · Trivy",
      },
      {
        slug: "svc/iac-aws",
        title: "AWS infrastructure as code",
        text: "Infrastructure that is described, versioned and reproducible: serverless, containers or Kubernetes.",
        stack: "Terraform · Lambda · ECS/EKS · IAM",
      },
      {
        slug: "svc/observability",
        title: "Observability & alerting",
        text: "Metrics, dashboards and alerts that matter: know a service is down before your users do.",
        stack: "Prometheus · Grafana · Alertmanager · Loki",
      },
    ],
  },
  cases: {
    eyebrow: "02 · CASE STUDIES",
    title: "Systems, not screenshots.",
    newTab: "opens in a new tab",
    columns: { service: "SERVICE", domain: "DOMAIN", metrics: "KEY FIGURES", status: "STATUS" },
    statusLabels: { live: "LIVE", code: "CODE" },
    items: [
      { name: "JustifAI", pitch: "Fully serverless document processing on AWS", domain: "SERVERLESS · IAC", metrics: "6 Terraform modules · 4 Lambdas + DLQ", status: "code", href: "https://github.com/seydinalimamoulayeyade/justifai" },
      { name: "devops-portfolio-mern", pitch: "A MERN app industrialised layer by layer", domain: "CI/CD · DEVSECOPS", metrics: "59/59 tests · 0 CRITICAL (Trivy) · 10-stage Jenkins", status: "live", href: "https://devops-portfolio-mern.vercel.app/" },
      { name: "Microservices e-commerce", pitch: "From Docker Compose to AWS EKS", domain: "KUBERNETES · AWS", metrics: "5 services · 4 databases · EKS via Terraform", status: "code", href: "https://github.com/seydinalimamoulayeyade/microservices-ecommerce" },
      { name: "API Health Monitor", pitch: "Probes, metrics and actionable alerts", domain: "OBSERVABILITY · SRE", metrics: "30 s probe · Alertmanager → Slack", status: "code", href: "https://github.com/seydinalimamoulayeyade/api-health-monitor" },
      { name: "ViaOps", pitch: "Learn DevOps like a real pipeline", domain: "OPEN SOURCE", metrics: "9 modules + ArgoCD · ~90 min", status: "live", href: "https://seydinalimamoulayeyade.github.io/viaops/" },
      { name: "Teranga AI", pitch: "Climate intelligence for the Sahel", domain: "AI · CLIMATE", metrics: "10 countries · 9 languages · 5 ML algorithms", status: "live", href: "https://teranga-assistant.onrender.com/" },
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
