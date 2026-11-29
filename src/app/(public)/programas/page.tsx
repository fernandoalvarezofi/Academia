import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { Container } from '@/shared/ui/container'
import { PortalEmptyState } from '@/modules/portal/components/page-intro'
import { ProgramGrid } from '@/modules/portal/components/program-grid'
import { ProgramsHero } from '@/modules/portal/components/programs-hero'
import { listPublishedPrograms } from '@/modules/portal/services'
import { programTypeFromSlug, programTypeLabels, programTypeOrder } from '@/modules/portal/labels'

export const metadata: Metadata = {
  title: 'Programas académicos',
  description:
    'Diplomaturas, especializaciones, cursos y seminarios de formación en ciberseguridad.',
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
      <ProgramsHero title="Programas académicos" />
      <Container className="pt-8 sm:pt-10">
        <p className="max-w-2xl text-body-lg text-fg-secondary">
          Diplomaturas, especializaciones, cursos y seminarios con clases grabadas y en vivo,
          evaluaciones y certificados verificables.
        </p>
        <nav aria-label="Filtrar por tipo de programa" className="mt-6">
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
      </Container>
      <Container className="py-10 sm:py-12">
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
