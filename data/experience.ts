import type { Role } from "@/types/content"

/** O primeiro item é o cargo atual e recebe o destaque da seção. */
export const roles: Role[] = [
  {
    company: "EmpreElas",
    title: {
      pt: "Desenvolvedor Full-Stack · Software Engineer",
      en: "Full-Stack Developer · Software Engineer",
    },
    period: { pt: "mai 2026 — presente", en: "May 2026 — present" },
    location: { pt: "São Paulo, SP · presencial", en: "São Paulo, Brazil · on-site" },
    summary: {
      pt: "Ownership end-to-end de aplicações em produção: arquitetura, frontend, backend, banco de dados, integrações, infraestrutura, deploy, segurança e sustentação.",
      en: "End-to-end ownership of production applications: system architecture, frontend, backend services, database design, integrations, infrastructure, deployment, security and production support.",
    },
    highlights: {
      pt: [
        "Desenvolvo interfaces em Next.js e React, com Server Components e renderização no servidor.",
        "Projeto e desenvolvo serviços de backend em NestJS: APIs REST e regras de negócio no servidor.",
        "Modelo e evoluo bancos PostgreSQL com Prisma, incluindo schema e migrations.",
        "Implemento autenticação e autorização das aplicações.",
        "Projeto e mantenho integrações com APIs externas e webhooks.",
        "Cuido de deploy e infraestrutura: Docker, Linux em VPS, Nginx como reverse proxy e pipelines de CI/CD.",
        "Sustento as aplicações em produção: diagnóstico e resolução de incidentes, correções e evolução contínua.",
        "Participo das decisões de arquitetura e de segurança das aplicações.",
      ],
      en: [
        "Build interfaces in Next.js and React, with Server Components and server-side rendering.",
        "Design and develop NestJS backend services: REST APIs and business rules on the server.",
        "Design and evolve PostgreSQL databases with Prisma, including schema and migrations.",
        "Implement authentication and authorization.",
        "Design and maintain third-party integrations and webhooks.",
        "Own deployment and infrastructure: Docker, Linux on a VPS, Nginx as a reverse proxy and CI/CD pipelines.",
        "Support the applications in production: diagnosing and resolving production incidents, fixes and continuous improvement.",
        "Take part in system architecture and application security decisions.",
      ],
    },
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Docker",
      "Linux / VPS",
      "Nginx",
      "CI/CD",
      "APIs REST",
    ],
  },
  {
    company: "Grupo Nasli",
    title: { pt: "Analista de TI", en: "IT Analyst" },
    period: { pt: "out 2025 — mai 2026", en: "Oct 2025 — May 2026" },
    location: { pt: "São Paulo, SP · presencial", en: "São Paulo, Brazil · on-site" },
    summary: {
      pt: "Migração interna da operação para a TI, atuando com suporte, infraestrutura e desenvolvimento de software.",
      en: "Moved internally from operations to IT, working across support, infrastructure and software development.",
    },
    highlights: {
      pt: [
        "Continuidade, manutenção e ampliação do sistema de gestão de vistorias veiculares.",
        "Evolução do sistema com recursos de gestão, níveis de permissão de usuário, integrações, dashboards e automação de processos.",
        "Suporte a usuários e manutenção dos sistemas internos.",
        "Atuação em infraestrutura e nas necessidades de tecnologia da operação.",
      ],
      en: [
        "Continued, maintained and expanded the vehicle inspection management system.",
        "Evolved the system with management features, user permission levels, integrations, dashboards and process automation.",
        "Provided user support and maintained internal systems.",
        "Worked with infrastructure and operational technology needs.",
      ],
    },
    stack: ["PHP", "JavaScript", "React", "Tailwind CSS", "SQL"],
  },
  {
    company: "Grupo Nasli",
    title: { pt: "Analista Veicular", en: "Vehicle Analyst" },
    period: { pt: "2024 — out 2025", en: "2024 — Oct 2025" },
    location: { pt: "São Paulo, SP · presencial", en: "São Paulo, Brazil · on-site" },
    summary: {
      pt: "Análise técnica de frotas e emissão de laudos de vistoria. Foi nesse período que comecei a construir software para a própria operação.",
      en: "Technical analysis of vehicle fleets and issuing of inspection reports. This is when I started building software for the operation itself.",
    },
    highlights: {
      pt: [
        "Em paralelo à função de analista, comecei a desenvolver um sistema interno de gestão de vistorias para resolver problemas de gestão que eu enfrentava na operação.",
        "Desenhei a solução a partir de necessidades reais da operação, enquanto aprendia desenvolvimento de software.",
        "O projeto foi a ponte para minha migração interna para a TI.",
      ],
      en: [
        "Alongside the analyst role, started building an internal vehicle inspection management system to solve management problems I faced in the operation itself.",
        "Designed the solution from real operational needs while learning software development.",
        "This project became the bridge to my internal move into IT.",
      ],
    },
    stack: [],
  },
  {
    company: "Hells Brindes",
    title: { pt: "Desenvolvedor Full-Stack", en: "Full-Stack Developer" },
    period: { pt: "2024 — 2026 · freelance", en: "2024 — 2026 · freelance" },
    location: { pt: "São Paulo, SP", en: "São Paulo, Brazil" },
    summary: {
      pt: "Arquitetura e desenvolvimento de um ERP sob medida para logística, financeiro e vendas, depois evoluído para uma plataforma SaaS multi-tenant.",
      en: "Designed and built a custom ERP for logistics, finance and sales operations, later evolved into a multi-tenant SaaS platform.",
    },
    highlights: {
      pt: [
        "Módulos de estoque, logística, comissões e faturamento.",
        "App mobile em React Native para gestão de campo e operação de vendas.",
        "Backend, estrutura de banco de dados e fluxos de negócio desenhados em torno das necessidades da operação do cliente.",
        "Evolução posterior do ERP sob medida para uma plataforma SaaS multi-tenant, capaz de atender múltiplos clientes.",
        "O cliente original continua usando a plataforma em produção no modelo SaaS.",
      ],
      en: [
        "Developed modules for inventory, logistics, commissions and invoicing.",
        "Built a React Native mobile application for field management and sales operations.",
        "Designed the backend, database structure and business workflows around the client's operational needs.",
        "Later evolved the custom ERP into a multi-tenant SaaS platform capable of serving multiple clients.",
        "The original client continues to use the platform in production under the SaaS model.",
      ],
    },
    stack: ["PHP", "React Native", "JavaScript", "SQL", "Bootstrap"],
  },
  {
    company: "Caio Bartender",
    title: { pt: "Desenvolvedor Freelance", en: "Freelance Developer" },
    period: { pt: "2025", en: "2025" },
    location: { pt: "São Paulo, SP · remoto", en: "São Paulo, Brazil · remote" },
    summary: {
      pt: "Site responsivo para apresentação de serviços de bartender, pensado para mobile e geração de leads.",
      en: "Responsive website presenting bartending services, designed for mobile and lead generation.",
    },
    highlights: { pt: [], en: [] },
    stack: ["React", "Tailwind CSS", "Framer Motion"],
  },
]
