import type { Metadata } from 'next'
import { Container } from '@/shared/ui/container'
import { PageIntro, PortalEmptyState } from '@/modules/portal/components/page-intro'
import { PersonCard } from '@/modules/portal/components/person-card'
import { listPublicAuthorities } from '@/modules/portal/institutional'

export const metadata: Metadata = { title: 'Autoridades académicas' }

export default async function AuthoritiesPage() {
  const authorities = await listPublicAuthorities()

  return (
    <>
      <PageIntro eyebrow="Institución" title="Autoridades académicas" description="Quienes conducen la academia y su propuesta formativa." />
      <Container className="py-12 sm:py-16">
        {authorities.length === 0 ? (
          <PortalEmptyState title="Información en preparación" description="La nómina de autoridades se publicará una vez confirmada por la institución." />
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {authorities.map((authority) => (
              <li key={authority.id}>
                <PersonCard
                  name={authority.fullName}
                  role={authority.position}
                  bio={authority.bio}
                  photoUrl={authority.photoUrl}
                  photoAlt={authority.photoAlt}
                />
              </li>
            ))}
          </ul>
        )}
      </Container>
    </>
  )
}
