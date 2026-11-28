import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { Container } from '@/shared/ui/container'
import { PageIntro, PortalEmptyState } from '@/modules/portal/components/page-intro'
import { ProgramGrid } from '@/modules/portal/components/program-grid'
import { listPublishedPrograms } from '@/modules/portal/services'
import { programTypeFromSlug, programTypeLabels, programTypeOrder } from '@/modules/portal/labels'

export const metadata: Metadata = {
  title: 'Programas académicos',
  description: 'Diplomaturas, especializaciones, cursos y seminarios de formación en ciberseguridad.',
}

type Props = { searchParams: Promise<{ tipo?: string }> }

export default async function ProgramsPage({ searchParams }: Props) {
  const { tipo } = await searchParams
  const type = programTypeFromSlug(tipo)
  const programs = await listPublishedPrograms(type)

  const filters = [
    { label: 'Todos', href: '/programas' as Route, active: !type },
    ...programTypeOrder.map((item) => ({
      label: programTypeLabels[item].plural,
      href: `/programas?tipo=${programTypeLabels[item].slug}` as Route,
      active: type === item,
    })),
  ]

  return (
    <>
      <PageIntro
        eyebrow="Oferta académica"
        title="Programas académicos"
        description="Diplomaturas, especializaciones, cursos y seminarios con clases grabadas y en vivo, evaluaciones y certificados verificables."
      >
        <nav aria-label="Filtrar por tipo de programa">
          <ul className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <li key={filter.label}>
                <Link
                  href={filter.href}
                  aria-current={filter.active ? 'page' : undefined}
                  className="inline-flex min-h-10 items-center rounded-full px-4 text-label text-fg-secondary ring-1 ring-line ring-inset hover:text-fg aria-[current=page]:bg-action aria-[current=page]:text-fg-on-action aria-[current=page]:ring-transparent"
                >
                  {filter.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </PageIntro>
      <Container className="py-12 sm:py-16">
        {programs.length === 0 ? (
          <PortalEmptyState
            title="Todavía no hay programas publicados"
            description="Cuando la academia publique su oferta, vas a encontrar acá cada programa con su detalle e inscripción."
          />
        ) : (
          <ProgramGrid programs={programs} />
        )}
      </Container>
    </>
  )
}
