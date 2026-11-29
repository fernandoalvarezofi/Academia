import type { Metadata, Route } from 'next'
import Link from 'next/link'
import { Container } from '@/shared/ui/container'
import { PageIntro, PortalEmptyState } from '@/modules/portal/components/page-intro'
import { PersonCard } from '@/modules/portal/components/person-card'
import { listPublicTeachers } from '@/modules/portal/institutional'

export const metadata: Metadata = { title: 'Cuerpo docente' }

export default async function TeachersPage() {
  const teachers = await listPublicTeachers()

  return (
    <>
      <PageIntro
        eyebrow="Institución"
        title="Cuerpo docente"
        description="Profesionales que enseñan desde la práctica y acompañan a cada alumno con consultas dentro del campus."
      />
      <Container className="py-12 sm:py-16">
        {teachers.length === 0 ? (
          <PortalEmptyState title="Pronto vas a conocer a nuestros docentes" description="Los perfiles del cuerpo docente se publican a medida que se confirman." />
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {teachers.map((teacher) => (
              <li key={teacher.slug}>
                <Link
                  href={`/docentes/${teacher.slug}` as Route}
                  className="block h-full rounded-xl transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  <PersonCard name={teacher.displayName} role={teacher.headline} bio={teacher.bio} photoUrl={teacher.photoUrl} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </>
  )
}
