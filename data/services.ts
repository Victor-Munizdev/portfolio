import type { Service } from "@/types/content"

export const services: Service[] = [
  {
    name: { pt: "Aplicações web e SaaS", en: "Web applications and SaaS" },
    description: {
      pt: "Do zero ao ar: produto completo, com frontend, backend, banco de dados e deploy.",
      en: "From zero to live: the complete product, with frontend, backend, database and deployment.",
    },
  },
  {
    name: { pt: "Sistemas internos", en: "Internal systems" },
    description: {
      pt: "ERPs, painéis e ferramentas operacionais sob medida para o seu processo.",
      en: "ERPs, dashboards and operational tools built around your process.",
    },
  },
  {
    name: { pt: "APIs e integrações", en: "APIs and integrations" },
    description: {
      pt: "APIs REST, webhooks e integrações com pagamentos e serviços externos.",
      en: "REST APIs, webhooks and integrations with payment providers and third-party services.",
    },
  },
  {
    name: { pt: "Modernização de sistemas", en: "System modernization" },
    description: {
      pt: "Evolução gradual de sistemas legados para uma base moderna e sustentável.",
      en: "Gradual migration of legacy systems to a modern, maintainable foundation.",
    },
  },
  {
    name: { pt: "Arquitetura", en: "Architecture" },
    description: {
      pt: "Arquitetura, modelo de dados e decisões técnicas definidos antes de escrever código.",
      en: "System architecture, database design and technical decisions settled before code is written.",
    },
  },
  {
    name: { pt: "Deploy e infraestrutura", en: "Deployment and infrastructure" },
    description: {
      pt: "Docker, VPS, Nginx e CI/CD para publicar de forma segura e repetível.",
      en: "Docker, VPS, Nginx and CI/CD pipelines for safe, repeatable releases.",
    },
  },
  {
    name: { pt: "Problemas de produção", en: "Production issues" },
    description: {
      pt: "Diagnóstico e correção de incidentes, instabilidade e gargalos em aplicações no ar.",
      en: "Diagnosing and fixing incidents, instability and bottlenecks in live applications.",
    },
  },
]
