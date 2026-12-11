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
  journey: {
    eyebrow: "03 · JOURNEY",
    title: "From application code to production.",
    steps: [
      { when: "2021 – 2025", title: "Full Stack Developer", detail: "ESP Dakar, SOSEN, Écoles Au Sénégal", status: "done" },
      { when: "2025 – 2026", title: "Architecture & Cloud", detail: "Edacy, AWS re/Start, AWS CCP", status: "done" },
      { when: "SEP – NOV 2026", title: "IT Operations", detail: "Dakar 2026 Youth Olympics · ITSM L3", status: "done" },
      { when: "DEC 2026 → ● RUNNING", title: "DevOps · Cuberfit", detail: "CI/CD, containers, monitoring", status: "running" },
      { when: "NEXT · QUEUED", title: "SAA-C03 → CKA", detail: "Heading for SRE", status: "queued" },
    ],
  },
  articles: {
    eyebrow: "04 · FIELD NOTES",
    title: "Incidents become articles.",
    newTab: "opens in a new tab",
    profile: { label: "All articles on Medium ↗", href: "https://medium.com/@seydinalimamoulayeyade" },
    items: [
      { date: "06.07.2026", lang: "FR", title: "Le bug qui m’a plus appris que le schéma d’architecture", href: "https://seydinalimamoulayeyade.medium.com/le-bug-qui-ma-plus-appris-que-le-sch%C3%A9ma-d-architecture-9266bb35f114" },
      { date: "19.03.2025", lang: "EN", title: "GitHub commit messages", href: "https://seydinalimamoulayeyade.medium.com/github-commit-messages-b92da0d61f33" },
      { date: "05.12.2024", lang: "EN", title: "10 Essential Skills to Become an Expert Laravel Developer", href: "https://seydinalimamoulayeyade.medium.com/10-essential-skills-to-become-an-expert-laravel-developer-d8846f8b7503" },
    ],
  },
  contact: {
    prompt: "$ incident open --priority=P1",
    title: "Got a system to make reliable? Let's talk.",
    text: "Freelance mission or full-time role: tell me about the context, I reply within 48 hours.",
    freelance: { label: "Propose a freelance mission", subject: "Freelance mission" },
    job: { label: "Discuss a full-time role", subject: "Full-time role" },
    links: [
      { label: "GitHub", href: "https://github.com/seydinalimamoulayeyade" },
      { label: "LinkedIn", href: "https://linkedin.com/in/limamou-laye" },
      { label: "Medium", href: "https://medium.com/@seydinalimamoulayeyade" },
    ],
  },
  caseStudy: {
    titleSuffix: "case study · Seydina Limamou Laye Yade",
    breadcrumb: "~/case-studies",
    role: "ROLE",
    period: "PERIOD",
    stack: "STACK",
    links: "LINKS",
    navLabel: "Case studies",
    back: "← All case studies",
    sections: { problem: "01 · THE PROBLEM", architecture: "02 · ARCHITECTURE", decisions: "03 · DECISIONS", delivered: "04 · SHIPPED", incident: "05 · INCIDENT & LESSON" },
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
