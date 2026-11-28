import Link from 'next/link'
import type { Route } from 'next'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/shared/ui/container'
import { SectionIntro } from '@/shared/ui/section-intro'
import { formatDate } from '../format-date'

export type PublicationPreview = {
  id: string
  href: Route
  typeLabel: string
  title: string
  summary: string
  publishedAt: string
}

const MAX_PUBLICATIONS = 3

export function LatestPublications({ publications }: { publications: PublicationPreview[] }) {
  if (publications.length === 0) return null

  return (
    <section aria-labelledby="novedades-titulo" className="py-16 md:py-24">
      <Container>
        <SectionIntro
          overline="Novedades"
          titleId="novedades-titulo"
          title="Noticias e investigaciones"
          className="border-b border-line pb-8"
        />
        <ul className="divide-y divide-line border-b border-line">
          {publications.slice(0, MAX_PUBLICATIONS).map((publication) => (
            <li
              key={publication.id}
              className="group relative flex flex-col gap-2 py-6 md:flex-row md:gap-6"
            >
              <time
                dateTime={publication.publishedAt}
                className="font-mono text-caption text-fg-muted md:w-30 md:shrink-0 md:pt-1"
              >
                {formatDate(publication.publishedAt)}
              </time>
              <div className="min-w-0 flex-1">
                <span className="inline-flex rounded-sm bg-status-neutral-bg px-2 py-0.5 text-caption font-medium text-status-neutral-fg">
                  {publication.typeLabel}
                </span>
                <h3 className="mt-2 text-h3">
                  <Link
                    href={publication.href}
                    className="inline-flex items-center gap-2 group-hover:underline after:absolute after:inset-0"
                  >
                    {publication.title}
                    <ArrowRight
                      aria-hidden="true"
                      size={18}
                      strokeWidth={1.5}
                      className="shrink-0 text-fg-accent transition-transform duration-300 ease-out-quint group-hover:translate-x-1"
                    />
                  </Link>
                </h3>
                <p className="mt-1 line-clamp-1 text-body-sm text-fg-secondary">
                  {publication.summary}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
