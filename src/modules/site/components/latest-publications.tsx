import Image from 'next/image'
import Link from 'next/link'
import type { Route } from 'next'
import { Container } from '@/shared/ui/container'

export type PublicationPreview = {
  id: string
  href: Route
  typeLabel: string
  title: string
  summary: string
  publishedAt: string
  image?: { url: string; alt: string }
}

type LatestPublicationsProps = {
  publications: PublicationPreview[]
}

const publicationDateFormat = new Intl.DateTimeFormat('es-AR', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'America/Argentina/Buenos_Aires',
})

export function LatestPublications({ publications }: LatestPublicationsProps) {
  if (publications.length === 0) return null

  return (
    <section aria-labelledby="publicaciones-titulo" className="bg-canvas py-16 md:py-20">
      <Container>
        <h2 id="publicaciones-titulo" className="text-h2-mobile md:text-h2">
          Noticias e investigaciones
        </h2>
        <ul className="mt-8 grid gap-10 md:mt-10 lg:grid-cols-3 lg:gap-6">
          {publications.map((publication, index) => (
            <li key={publication.id} className="md:grid md:grid-cols-8 md:gap-6 lg:block">
              {publication.image && (
                <div
                  className={`relative mb-4 aspect-video overflow-hidden rounded-lg md:col-span-3 md:mb-0 md:aspect-4/3 lg:mb-4 lg:aspect-video ${
                    index === 0 ? '' : 'hidden md:block'
                  }`}
                >
                  <Image
                    src={publication.image.url}
                    alt={publication.image.alt}
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 768px) 260px, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
              <div className={publication.image ? 'md:col-span-5' : 'md:col-span-8'}>
                <p className="font-mono text-overline text-fg-secondary uppercase">
                  {publication.typeLabel} ·{' '}
                  <time dateTime={publication.publishedAt}>
                    {publicationDateFormat.format(new Date(publication.publishedAt))}
                  </time>
                </p>
                <h3 className="mt-2 text-h3">
                  <Link href={publication.href} className="hover:underline">
                    {publication.title}
                  </Link>
                </h3>
                <p className="mt-2 line-clamp-2 text-fg-secondary">{publication.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
