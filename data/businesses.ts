import type { Localized } from "@/lib/i18n"

interface Business {
  name: string
  href?: string
  description: Localized
}

export const businesses: Business[] = [
  {
    name: "EmpreElas",
    href: "https://empreelas.com/",
    description: {
      pt: "Responsável pela estratégia, arquitetura e operação tecnológica do negócio.",
      en: "Responsible for the business’s technology strategy, architecture and operations.",
    },
  },
  {
    name: "Reavy Financial",
    href: "https://financial.reavycompany.com/",
    description: { pt: "Fintech voltada a soluções financeiras.", en: "A fintech focused on financial solutions." },
  },
  {
    name: "Neavy Company",
    href: "https://neavycompany.com/",
    description: { pt: "Empresa de tecnologia atualmente focada no mercado imobiliário.", en: "A technology company currently focused on real estate." },
  },
  {
    name: "Venyx Group",
    href: "https://venyxgroup.com/",
    description: { pt: "Empresa de software com um CRM único para diversas áreas de uma empresa.", en: "A software company with a unified CRM for different areas of a business." },
  },
  {
    name: "Elive Commerce",
    href: "https://app.elivecommerce.com/",
    description: { pt: "Empresa de software focada em live commerce.", en: "A software company focused on live commerce." },
  },
]
