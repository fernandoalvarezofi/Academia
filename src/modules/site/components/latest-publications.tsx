import Link from 'next/link'
import type { Route } from 'next'
import { ChevronRight, Newspaper } from 'lucide-react'
import { Container } from '@/shared/ui/container'
import { DemoBadge } from '@/shared/ui/demo-label'
import { homeSectionIds } from '../content'
import { formatDate } from '../format-date'
import type { PublicationPreview } from '../home-content'

const MAX_PUBLICATIONS = 3

type LatestPublicationsProps = {
  publications: PublicationPreview[]
  isDemo: boolean
}

export function LatestPublications({ publications, isDemo }: LatestPublicationsProps) {
  if (publications.length === 0) return null

  return (
    <section
      id={homeSectionIds.news}
      aria-labelledby="novedades-titulo"
      className="bg-subtle py-16 md:py-24"
    >
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="novedades-titulo" className="text-h2-mobile text-fg md:text-h2">
              Noticias
            </h2>
            <p className="mt-3 text-body-lg text-fg-secondary">
              Novedades e investigaciones de la academia
            </p>
          </div>
          {isDemo && <DemoBadge />}
        </div>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {publications.slice(0, MAX_PUBLICATIONS).map((publication) => (
            <li key={publication.id}>
              <Link href={publication.href as Route} className="group flex flex-col gap-4">
                <span className="relative block aspect-[7/6] overflow-hidden bg-brand-900">
                  {publication.coverUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element -- portada servida desde el Storage público de Supabase
                    <img
                      src={publication.coverUrl}
                      alt={publication.coverAlt ?? ''}
                      className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="flex size-full items-center justify-center text-brand-100"
                    >
                      <Newspaper className="size-14" strokeWidth={1.5} />
                    </span>
                  )}
                </span>
                <span className="flex flex-col gap-2">
                  <span className="text-caption text-fg-muted">
                    {publication.typeLabel} ·{' '}
                    <time dateTime={publication.publishedAt}>
                      {formatDate(publication.publishedAt)}
                    </time>
                  </span>
                  <span className="text-h4 text-fg group-hover:underline">{publication.title}</span>
                  <span className="line-clamp-4 text-body-sm text-fg-secondary">
                    {publication.summary}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex justify-end">
          <Link
            href="/noticias"
            className="inline-flex min-h-12 items-center gap-2 bg-brand-900 px-6 text-label text-white transition-colors duration-150 hover:bg-brand-800"
          >
            Ver más noticias
            <ChevronRight aria-hidden="true" size={18} />
          </Link>
        </div>
      </Container>
    </section>
  )
}
