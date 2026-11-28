import Link from 'next/link'
import type { Route } from 'next'
import { Container } from '@/shared/ui/container'

export type AreaPreview = {
  id: string
  name: string
  href: Route
  programCount: number
}

function programCountLabel(count: number) {
  return count === 1 ? '1 programa' : `${count} programas`
}

export function AreasIndex({ areas }: { areas: AreaPreview[] }) {
  if (areas.length === 0) return null

  return (
    <section aria-labelledby="areas-titulo" className="border-y border-line bg-surface">
      <Container className="flex h-11 items-center">
        <h2 id="areas-titulo" className="font-mono text-overline text-fg-muted uppercase">
          Áreas
        </h2>
      </Container>
      <ol className="border-t border-line md:flex md:snap-x md:overflow-x-auto">
        {areas.map((area, index) => (
          <li
            key={area.id}
            className="border-b border-line md:shrink-0 md:snap-start md:border-r md:border-b-0"
          >
            <Link
              href={area.href}
              aria-label={`${area.name}, ${programCountLabel(area.programCount)}`}
              className="group flex items-baseline gap-3 px-4 py-6 transition-colors duration-120 ease-standard hover:bg-glass focus-visible:bg-glass md:px-7"
            >
              <span className="font-mono text-caption text-fg-muted">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="text-h2-mobile tracking-tighter text-fg-secondary group-hover:text-fg group-hover:underline group-focus-visible:text-fg md:text-h1">
                {area.name}
              </span>
              <span className="text-caption text-fg-muted group-hover:text-fg-accent group-focus-visible:text-fg-accent">
                {programCountLabel(area.programCount)}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  )
}
