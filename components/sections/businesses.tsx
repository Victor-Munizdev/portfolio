import { ExternalLink } from "@/components/ui/external-link"
import { Section } from "@/components/ui/section"
import { businesses } from "@/data/businesses"
import { dictionary } from "@/data/dictionary"
import type { Locale } from "@/lib/i18n"

export function Businesses({ locale }: { locale: Locale }) {
  const t = dictionary[locale]

  return (
    <Section id="businesses" title={t.businesses.title} lead={t.businesses.lead}>
      <ul className="mt-12 grid border-b border-line md:grid-cols-2 md:gap-x-10">
        {businesses.map((business) => (
          <li key={business.name} data-reveal className="flex flex-col items-start border-t border-line py-7">
            <p className="text-sm font-medium uppercase tracking-wider text-fog">CTO</p>
            <h3 className="mt-3 text-heading">{business.name}</h3>
            <p className="mt-3 max-w-prose text-text-2">{business.description[locale]}</p>
            {business.href ? (
              <ExternalLink href={business.href} newTabLabel={t.external} className="mt-5">
                {t.businesses.visit} <span className="sr-only">{business.name}</span>
              </ExternalLink>
            ) : null}
          </li>
        ))}
      </ul>
    </Section>
  )
}
