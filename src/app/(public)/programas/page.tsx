import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { Search } from 'lucide-react'
import { Container } from '@/shared/ui/container'
import { PortalEmptyState } from '@/modules/portal/components/page-intro'
import { ProgramGrid } from '@/modules/portal/components/program-grid'
import { PageHero } from '@/modules/portal/components/page-hero'
import { listPublishedPrograms } from '@/modules/portal/services'
import { PROGRAM_SEARCH_MAX_LENGTH, normalizeSearch } from '@/modules/portal/search'
import { programTypeFromSlug, programTypeLabels, programTypeOrder } from '@/modules/portal/labels'

export const metadata: Metadata = {
  title: 'Programas académicos',
  description:
    'Diplomaturas, especializaciones, cursos y seminarios de formación en ciberseguridad.',
}

type Props = { searchParams: Promise<{ tipo?: string; q?: string }> }

function programsHref(tipo: string | undefined, search: string | undefined): Route {
  const params = new URLSearchParams()
  if (tipo) params.set('tipo', tipo)
  if (search) params.set('q', search)
  const query = params.toString()
  return (query ? `/programas?${query}` : '/programas') as Route
}

export default async function ProgramsPage({ searchParams }: Props) {
  const { tipo, q } = await searchParams
  const type = programTypeFromSlug(tipo)
  const search = normalizeSearch(q)
  const programs = await listPublishedPrograms(type, search)
  const typeSlug = type ? programTypeLabels[type].slug : undefined

  const filters = [
    { label: 'Todos', href: programsHref(undefined, search), active: !type },
    ...programTypeOrder.map((item) => ({
      label: programTypeLabels[item].plural,
      href: programsHref(programTypeLabels[item].slug, search),
      active: type === item,
    })),
  ]

  return (
    <>
      <PageHero title="Programas académicos" />
      <Container className="pt-8 sm:pt-10">
        <p className="max-w-2xl text-body-lg text-fg-secondary">
          Diplomaturas, especializaciones, cursos y seminarios con clases grabadas y en vivo,
          evaluaciones y certificados verificables.
        </p>
        <form role="search" action="/programas" className="mt-6 flex max-w-xl gap-2">
          {typeSlug ? <input type="hidden" name="tipo" value={typeSlug} /> : null}
          <label htmlFor="buscar-programa" className="sr-only">
            Buscar un programa por su nombre
          </label>
          <div className="relative flex-1">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-fg-muted"
            />
            <input
              id="buscar-programa"
              type="search"
              name="q"
              defaultValue={search}
              maxLength={PROGRAM_SEARCH_MAX_LENGTH}
              placeholder="Buscar por nombre"
              className="min-h-12 w-full rounded-full bg-raised pr-4 pl-11 text-body text-fg ring-1 ring-line ring-inset placeholder:text-fg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            />
          </div>
          <button
            type="submit"
            className="inline-flex min-h-12 items-center rounded-full bg-action px-5 text-label text-fg-on-action hover:bg-action-hover"
          >
            Buscar
          </button>
        </form>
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
        {search ? (
          <p aria-live="polite" className="mb-6 text-body-sm text-fg-secondary">
            {programs.length === 1 ? '1 resultado' : `${programs.length} resultados`} para «{search}
            ».{' '}
            <Link
              href={programsHref(typeSlug, undefined)}
              className="text-label text-link hover:text-link-hover"
            >
              Limpiar búsqueda
            </Link>
          </p>
        ) : null}
        {programs.length === 0 ? (
          search ? (
            <PortalEmptyState
              title="No encontramos programas con ese nombre"
              description="Probá con otra palabra o quitá el filtro de tipo para ver toda la oferta."
            />
          ) : (
            <PortalEmptyState
              title="Todavía no hay programas publicados"
              description="Cuando la academia publique su oferta, vas a encontrar acá cada programa con su detalle e inscripción."
            />
          )
        ) : (
          <ProgramGrid programs={programs} />
        )}
      </Container>
    </>
  )
}
