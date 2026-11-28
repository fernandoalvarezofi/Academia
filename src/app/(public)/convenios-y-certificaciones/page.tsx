import type { Metadata } from 'next'
import { Container } from '@/shared/ui/container'
import { PageIntro, PortalEmptyState } from '@/modules/portal/components/page-intro'
import { listPublicAffiliations, type AffiliationSummary } from '@/modules/portal/institutional'
import { longDate } from '@/modules/portal/labels'

export const metadata: Metadata = { title: 'Convenios y certificaciones' }

function validity(item: AffiliationSummary): string | null {
  if (!item.validFrom && !item.validUntil) return null
  const from = item.validFrom ? longDate.format(new Date(item.validFrom)) : null
  const until = item.validUntil ? longDate.format(new Date(item.validUntil)) : null
  if (from && until) return `Vigencia: ${from} al ${until}`
  return from ? `Vigente desde ${from}` : `Vigente hasta ${until}`
}

function AffiliationList({ title, items }: { title: string; items: AffiliationSummary[] }) {
  if (items.length === 0) return null
  return (
    <section aria-label={title} className="flex flex-col gap-4">
      <h2 className="text-h2-mobile text-fg sm:text-h2">{title}</h2>
      <ul className="grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <li key={item.id} className="flex flex-col gap-2 rounded-xl border border-line bg-raised p-6">
            <p className="font-mono text-overline uppercase text-fg-accent">{item.organizationName}</p>
            <p className="text-h4 text-fg">{item.title}</p>
            {item.description ? <p className="text-body-sm text-fg-secondary">{item.description}</p> : null}
            {validity(item) ? <p className="text-caption text-fg-muted">{validity(item)}</p> : null}
            {item.url ? (
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-body-sm text-link hover:text-link-hover">
                Más información
              </a>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default async function AffiliationsPage() {
  const items = await listPublicAffiliations()
  const agreements = items.filter((item) => item.kind === 'agreement')
  const certifications = items.filter((item) => item.kind === 'certification')

  return (
    <>
      <PageIntro
        eyebrow="Institución"
        title="Convenios y certificaciones"
        description="Acuerdos de colaboración con organizaciones y certificaciones de la academia."
      />
      <Container className="flex flex-col gap-14 py-12 sm:py-16">
        {items.length === 0 ? (
          <PortalEmptyState title="Información en preparación" description="Los convenios y certificaciones se publican una vez confirmados por la institución." />
        ) : (
          <>
            <AffiliationList title="Convenios" items={agreements} />
            <AffiliationList title="Certificaciones" items={certifications} />
          </>
        )}
        <p className="text-caption text-fg-muted">
          Los certificados que emite la academia son propios. El reconocimiento oficial depende de acuerdos institucionales específicos.
        </p>
      </Container>
    </>
  )
}
