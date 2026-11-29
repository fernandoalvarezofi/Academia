import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { Container } from '@/shared/ui/container'
import { PageHero } from '@/modules/portal/components/page-hero'
import { PortalEmptyState } from '@/modules/portal/components/page-intro'
import { PersonCard } from '@/modules/portal/components/person-card'
import { ProgramGrid } from '@/modules/portal/components/program-grid'
import { getPublicTeacher } from '@/modules/portal/institutional'

export const revalidate = 300

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const teacher = await getPublicTeacher((await params).slug)
  if (!teacher) return {}
  return {
    title: teacher.displayName,
    description: teacher.headline ?? `Perfil docente de ${teacher.displayName}.`,
    alternates: { canonical: `/docentes/${teacher.slug}` },
  }
}

export default async function TeacherPage({ params }: Props) {
  const teacher = await getPublicTeacher((await params).slug)
  if (!teacher) notFound()

  return (
    <>
      <PageHero eyebrow="Cuerpo docente" title={teacher.displayName} />
      <Container className="grid gap-10 py-10 sm:py-12 lg:grid-cols-[20rem_1fr]">
        <div className="flex flex-col gap-4">
          <PersonCard
            name={teacher.displayName}
            role={teacher.headline}
            bio={teacher.bio}
            photoUrl={teacher.photoUrl}
          />
          <Link
            href="/docentes"
            className="inline-flex items-center gap-2 text-label text-link hover:text-link-hover"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Todo el cuerpo docente
          </Link>
        </div>
        <section aria-labelledby="programas-docente">
          <h2 id="programas-docente" className="text-h3 text-fg">
            Programas en los que enseña
          </h2>
          <div className="mt-6">
            {teacher.programs.length === 0 ? (
              <PortalEmptyState
                title="Sin programas publicados por ahora"
                description="Cuando la academia publique un programa con cursos a su cargo, aparece acá."
              />
            ) : (
              <ProgramGrid programs={teacher.programs} />
            )}
          </div>
        </section>
      </Container>
    </>
  )
}
