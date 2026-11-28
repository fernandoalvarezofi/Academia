import { Container } from '@/shared/ui/container'
import { DemoBadge } from '@/shared/ui/demo-label'
import { SectionIntro } from '@/shared/ui/section-intro'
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
      className="py-20 md:py-28 lg:py-32"
    >
      <Container>
        <div className="flex flex-col gap-4 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
          <SectionIntro
            overline="Novedades"
            titleId="novedades-titulo"
            title="Noticias e investigaciones"
          />
          {isDemo && <DemoBadge className="self-start md:self-auto" />}
        </div>
        <ul className="lg:mt-10 lg:grid lg:grid-cols-3 lg:gap-4">
          {publications.slice(0, MAX_PUBLICATIONS).map((publication) => (
            <li
              key={publication.id}
              className="border-b border-line py-6 lg:rounded-lg lg:border-0 lg:bg-surface lg:p-6 lg:shadow-card"
            >
              <article>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex rounded-sm bg-status-neutral-bg px-2 py-0.5 text-caption font-medium text-status-neutral-fg">
                    {publication.typeLabel}
                  </span>
                  <time
                    dateTime={publication.publishedAt}
                    className="font-mono text-caption text-fg-muted"
                  >
                    {formatDate(publication.publishedAt)}
                  </time>
                </div>
                <h3 className="mt-4 text-h3 text-fg">{publication.title}</h3>
                <p className="mt-2 line-clamp-2 text-body-sm text-fg-secondary">
                  {publication.summary}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
