import type { Metadata } from 'next'
import { requireRole } from '@/shared/auth/session'
import { listPendingRequests } from '@/modules/enrollments/admin'
import { approveRequestAction, rejectRequestAction } from '@/modules/enrollments/admin-actions'
import { EmptyState } from '@/shared/ui/empty-state'

export const metadata: Metadata = { title: 'Solicitudes de inscripción' }

const dateFormat = new Intl.DateTimeFormat('es-AR', { dateStyle: 'medium', timeStyle: 'short' })

export default async function AdminRequestsPage() {
  await requireRole(['admin'], '/admin/solicitudes')
  const requests = await listPendingRequests()

  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="font-mono text-overline uppercase text-fg-muted">Administración</p>
        <h1 className="mt-2 text-h1-mobile sm:text-h1">Solicitudes de inscripción</h1>
      </header>
      {requests.length === 0 ? (
        <EmptyState title="No hay solicitudes pendientes" description="Las solicitudes nuevas de los alumnos van a aparecer acá para que las revises." />
      ) : (
        <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
          {requests.map((request) => (
            <li key={request.id} className="flex flex-col gap-4 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-body text-fg">{request.studentName}</p>
                <p className="text-caption text-fg-muted">{request.studentEmail}</p>
                <p className="mt-1 text-body-sm text-fg-secondary">
                  {request.targetTitle} · {dateFormat.format(new Date(request.requestedAt))}
                </p>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <form action={approveRequestAction}>
                  <input type="hidden" name="requestId" value={request.id} />
                  <button type="submit" className="min-h-10 rounded-full bg-action px-4 text-label text-fg-on-action hover:bg-action-hover">
                    Aprobar
                  </button>
                </form>
                <form action={rejectRequestAction} className="flex gap-2">
                  <input type="hidden" name="requestId" value={request.id} />
                  <label className="sr-only" htmlFor={`note-${request.id}`}>Motivo del rechazo</label>
                  <input
                    id={`note-${request.id}`}
                    name="note"
                    maxLength={1000}
                    placeholder="Motivo (opcional)"
                    className="min-h-10 rounded-md border border-line-control bg-surface px-3 text-body-sm"
                  />
                  <button type="submit" className="min-h-10 rounded-full px-4 text-label text-status-danger-fg ring-1 ring-line ring-inset hover:bg-status-danger-bg">
                    Rechazar
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
