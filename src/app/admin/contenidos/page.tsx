import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { requireRole } from '@/shared/auth/session'
import { sections } from '@/modules/institutional/sections'

export const metadata: Metadata = { title: 'Contenido institucional' }

export default async function ContentHubPage() {
  await requireRole(['admin'], '/admin/contenidos')
  const entries = await Promise.all(
    Object.entries(sections).map(async ([key, section]) => {
      const rows = await section.list()
      return { key, section, total: rows.length, visible: rows.filter((row) => row.visible).length }
    }),
  )

  return (
    <div className="flex flex-col gap-8">
      <header>
        <p className="font-mono text-overline uppercase text-fg-muted">Portal</p>
        <h1 className="mt-2 text-h1-mobile sm:text-h1">Contenido institucional</h1>
        <p className="mt-1 max-w-prose text-body text-fg-secondary">
          Lo que cargues acá se muestra en el sitio público. Cargá como visible solo información confirmada por la institución.
        </p>
      </header>
      <ul className="grid gap-4 md:grid-cols-2">
        {entries.map(({ key, section, total, visible }) => (
          <li key={key}>
            <Link
              href={`/admin/contenidos/${key}` as Route}
              className="flex h-full flex-col gap-2 rounded-lg border border-line bg-surface p-5 transition-colors duration-120 hover:bg-raised"
            >
              <span className="text-h4 text-fg">{section.title}</span>
              <span className="text-body-sm text-fg-secondary">{section.description}</span>
              <span className="mt-auto pt-2 text-caption text-fg-muted">
                {total} cargados · {visible} visibles en el sitio
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
