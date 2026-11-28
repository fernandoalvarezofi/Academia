import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { notFound } from 'next/navigation'
import { z } from 'zod'
import { requireRole } from '@/shared/auth/session'
import { publicAssetsBaseUrl } from '@/shared/supabase/public'
import { isSectionKey, sections } from '@/modules/institutional/sections'
import { deleteContentAction } from '@/modules/institutional/actions'
import { ContentForm } from '@/modules/institutional/components/content-form'
import { EmptyState } from '@/shared/ui/empty-state'

export const metadata: Metadata = { title: 'Contenido institucional' }

type Props = {
  params: Promise<{ seccion: string }>
  searchParams: Promise<{ editar?: string; nuevo?: string; guardado?: string }>
}

export default async function ContentSectionPage({ params, searchParams }: Props) {
  const { seccion } = await params
  const { editar, nuevo, guardado } = await searchParams
  await requireRole(['admin'], `/admin/contenidos/${seccion}`)
  if (!isSectionKey(seccion)) notFound()
  const section = sections[seccion]

  const editingId = editar && z.uuid().safeParse(editar).success ? editar : undefined
  const creating = nuevo === '1' && section.creatable
  const [rows, fields] = await Promise.all([
    section.list(),
    editingId || creating ? section.fields(editingId) : Promise.resolve(null),
  ])
  if (editingId && !fields) notFound()
  const basePath = `/admin/contenidos/${seccion}`

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link href="/admin/contenidos" className="text-body-sm text-link hover:text-link-hover">← Contenido institucional</Link>
          <h1 className="mt-2 text-h1-mobile sm:text-h1">{section.title}</h1>
          <p className="mt-1 max-w-prose text-body text-fg-secondary">{section.description}</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link href={section.publicHref} target="_blank" className="text-label text-link hover:text-link-hover">
            Ver en el sitio ↗
          </Link>
          {section.creatable && !creating ? (
            <Link
              href={`${basePath}?nuevo=1` as Route}
              className="inline-flex min-h-11 items-center rounded-full bg-action px-5 text-label text-fg-on-action hover:bg-action-hover"
            >
              Agregar {section.singular}
            </Link>
          ) : null}
        </div>
      </header>

      {guardado ? (
        <p role="status" className="rounded-md bg-status-success-bg px-3 py-2.5 text-body-sm text-status-success-fg">
          Cambios guardados. El sitio público ya muestra la versión actualizada.
        </p>
      ) : null}

      {fields ? (
        <section aria-labelledby="formulario" className="flex flex-col gap-4 rounded-lg border border-line bg-surface p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 id="formulario" className="text-h3">
              {editingId ? `Editar ${section.singular}` : `Agregar ${section.singular}`}
            </h2>
            <Link href={basePath as Route} className="text-body-sm text-link hover:text-link-hover">Cancelar</Link>
          </div>
          <ContentForm
            key={editingId ?? 'nuevo'}
            action={section.action}
            fields={fields}
            hiddenId={editingId}
            submitLabel={editingId ? 'Guardar cambios' : 'Crear'}
            publicBaseUrl={publicAssetsBaseUrl()}
          />
          {editingId && section.deletable ? (
            <details className="self-start text-body-sm">
              <summary className="cursor-pointer text-status-danger-fg">Eliminar</summary>
              <form action={deleteContentAction} className="mt-3 flex flex-wrap items-center gap-3 rounded-md bg-status-danger-bg p-3">
                <input type="hidden" name="section" value={seccion} />
                <input type="hidden" name="id" value={editingId} />
                <span className="text-status-danger-fg">Esta acción no se puede deshacer.</span>
                <button type="submit" className="rounded-full px-4 py-1.5 text-label text-status-danger-fg ring-1 ring-current">
                  Confirmar eliminación
                </button>
              </form>
            </details>
          ) : null}
        </section>
      ) : null}

      {rows.length === 0 ? (
        <EmptyState
          title="Todavía no hay contenido cargado"
          description={section.creatable ? `Usá “Agregar ${section.singular}” para cargar el primero.` : section.description}
        />
      ) : (
        <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
          {rows.map((row) => (
            <li key={row.id}>
              <Link
                href={`${basePath}?editar=${row.id}` as Route}
                aria-current={row.id === editingId ? 'true' : undefined}
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 hover:bg-raised aria-[current=true]:bg-raised"
              >
                <span className="flex flex-col">
                  <span className="text-body text-fg">{row.title}</span>
                  <span className="text-caption text-fg-muted">{row.subtitle}</span>
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-caption ${row.visible ? 'bg-status-success-bg text-status-success-fg' : 'bg-status-neutral-bg text-status-neutral-fg'}`}
                >
                  {row.visible ? 'Visible' : 'Oculto'}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
