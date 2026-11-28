import Link from 'next/link'
import type { Route } from 'next'
import { getSiteUrl } from '@/shared/config/site-url'

type BreadcrumbsProps = {
  ancestors: { label: string; href: Route }[]
  currentLabel: string
}

function breadcrumbListJsonLd({ ancestors, currentLabel }: BreadcrumbsProps) {
  const siteUrl = getSiteUrl()
  const itemListElement = [
    ...ancestors.map((ancestor, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: ancestor.label,
      item: new URL(ancestor.href, siteUrl).toString(),
    })),
    { '@type': 'ListItem', position: ancestors.length + 1, name: currentLabel },
  ]
  // Escapa "<" para que el contenido no pueda cerrar la etiqueta <script>.
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement,
  }).replace(/</g, '\\u003c')
}

export function Breadcrumbs({ ancestors, currentLabel }: BreadcrumbsProps) {
  const parent = ancestors.at(-1)

  return (
    <nav aria-label="Ruta" className="text-body-sm text-fg-secondary">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbListJsonLd({ ancestors, currentLabel }) }}
      />
      {parent && (
        <Link href={parent.href} className="hover:text-fg hover:underline md:hidden">
          <span aria-hidden="true">← </span>
          {parent.label}
        </Link>
      )}
      <ol className="hidden flex-wrap items-center gap-2 md:flex">
        {ancestors.map((ancestor) => (
          <li key={ancestor.href} className="flex items-center gap-2">
            <Link href={ancestor.href} className="hover:text-fg hover:underline">
              {ancestor.label}
            </Link>
            <span aria-hidden="true" className="text-fg-muted">
              /
            </span>
          </li>
        ))}
        <li aria-current="page" className="text-fg">
          {currentLabel}
        </li>
      </ol>
    </nav>
  )
}
