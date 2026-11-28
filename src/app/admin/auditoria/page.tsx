import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { requireRole } from '@/shared/auth/session'
import { auditActionLabels, listAuditEntries } from '@/modules/reports/audit'
import { EmptyState } from '@/shared/ui/empty-state'

export const metadata: Metadata = { title: 'Auditoría' }

const dateFormat = new Intl.DateTimeFormat('es-AR', { dateStyle: 'medium', timeStyle: 'short' })

type Props = { searchParams: Promise<{ pagina?: string; accion?: string }> }

function pageHref(page: number, action?: string): Route {
  const params = new URLSearchParams()
  if (page > 1) params.set('pagina', String(page))
  if (action) params.set('accion', action)
  const query = params.toString()
  return (query ? `/admin/auditoria?${query}` : '/admin/auditoria') as Route
}

function describeMetadata(metadata: unknown): string {
  if (!metadata || typeof metadata !== 'object' || Array.isArray(metadata)) return ''
  return Object.entries(metadata as Record<string, unknown>)
    .filter(([, value]) => value !== null && typeof value !== 'object')
    .map(([key, value]) => `${key}: ${String(value)}`)
    .join(' · ')
}

export default async function AuditPage({ searchParams }: Props) {
  await requireRole(['admin'], '/admin/auditoria')
  const { pagina, accion } = await searchParams
  const page = Math.max(1, Math.min(Number.parseInt(pagina ?? '1', 10) || 1, 1000))
  const action = accion && Object.hasOwn(auditActionLabels, accion) ? accion : undefined
  const { entries, hasMore } = await listAuditEntries(page, action)

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-overline uppercase text-fg-muted">Administración</p>
          <h1 className="mt-2 text-h1-mobile sm:text-h1">Auditoría</h1>
          <p className="mt-1 max-w-prose text-body-sm text-fg-secondary">
            Registro inalterable de las acciones sensibles: cambios de rol, inscripciones, solicitudes y certificados.
          </p>
        </div>
        <form className="flex gap-2" role="search">
          <label htmlFor="accion" className="sr-only">Filtrar por acción</label>
          <select id="accion" name="accion" defaultValue={action ?? ''} className="min-h-10 rounded-md border border-line-control bg-surface px-3 text-body-sm">
            <option value="">Todas las acciones</option>
            {Object.entries(auditActionLabels).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
          <button type="submit" className="min-h-10 rounded-full px-4 text-label ring-1 ring-line ring-inset hover:bg-raised">Filtrar</button>
        </form>
      </header>

      {entries.length === 0 ? (
        <EmptyState title="No hay registros" description={action ? 'Probá con otra acción.' : 'Las acciones sensibles van a quedar registradas acá.'} />
      ) : (
        <div className="overflow-x-auto rounded-lg border border-line bg-surface">
          <table className="w-full min-w-[44rem] text-left text-body-sm">
            <thead className="border-b border-line text-fg-muted">
              <tr>
                <th scope="col" className="px-4 py-3 font-normal">Fecha</th>
                <th scope="col" className="px-4 py-3 font-normal">Acción</th>
                <th scope="col" className="px-4 py-3 font-normal">Realizada por</th>
                <th scope="col" className="px-4 py-3 font-normal">Detalle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {entries.map((entry) => (
                <tr key={entry.id}>
                  <td className="whitespace-nowrap px-4 py-3 text-fg-secondary">{dateFormat.format(new Date(entry.createdAt))}</td>
                  <td className="px-4 py-3 text-fg">{auditActionLabels[entry.action] ?? entry.action}</td>
                  <td className="px-4 py-3 text-fg-secondary">{entry.actorName ?? 'Sistema'}</td>
                  <td className="px-4 py-3 font-mono text-caption text-fg-muted">
                    {[entry.entityId ? `${entry.entityType} ${entry.entityId.slice(0, 19)}` : entry.entityType, describeMetadata(entry.metadata)]
                      .filter(Boolean)
                      .join(' · ')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {page > 1 || hasMore ? (
        <nav aria-label="Paginación" className="flex items-center justify-between">
          {page > 1 ? <Link href={pageHref(page - 1, action)} className="text-label text-link hover:text-link-hover">← Más recientes</Link> : <span />}
          <span className="text-caption text-fg-muted">Página {page}</span>
          {hasMore ? <Link href={pageHref(page + 1, action)} className="text-label text-link hover:text-link-hover">Anteriores →</Link> : <span />}
        </nav>
      ) : null}
    </div>
  )
}
