import type { Metadata } from 'next'
import { requireRole } from '@/shared/auth/session'
import { getMyRequests, type RequestStatus } from '@/modules/enrollments/services'
import { cancelEnrollmentRequestAction } from '@/modules/enrollments/actions'
import { EmptyState } from '@/shared/ui/empty-state'

export const metadata: Metadata = { title: 'Mis solicitudes' }

const statusLabels: Record<RequestStatus, { label: string; tone: string }> = {
  pending: { label: 'En revisión', tone: 'bg-status-info-bg text-status-info-fg' },
  approved: { label: 'Aprobada', tone: 'bg-status-success-bg text-status-success-fg' },
  rejected: { label: 'Rechazada', tone: 'bg-status-danger-bg text-status-danger-fg' },
  cancelled: { label: 'Cancelada', tone: 'bg-status-neutral-bg text-status-neutral-fg' },
}

const dateFormat = new Intl.DateTimeFormat('es-AR', { dateStyle: 'long' })

export default async function MyRequestsPage() {
  const session = await requireRole(['student'], '/campus/solicitudes')
  const requests = await getMyRequests(session.profile.id)

  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="font-mono text-overline uppercase text-fg-muted">Campus</p>
        <h1 className="mt-2 text-h1-mobile sm:text-h1">Mis solicitudes</h1>
      </header>
      {requests.length === 0 ? (
        <EmptyState
          title="Todavía no enviaste solicitudes"
          description="Desde la ficha de cada programa podés solicitar la inscripción. Acá vas a ver su estado."
        />
      ) : (
        <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
          {requests.map((request) => (
            <li key={request.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-body text-fg">{request.targetTitle}</p>
                <p className="text-caption text-fg-muted">Enviada el {dateFormat.format(new Date(request.requestedAt))}</p>
                {request.status === 'rejected' && request.reviewNote ? (
                  <p className="mt-1 text-body-sm text-fg-secondary">Motivo: {request.reviewNote}</p>
                ) : null}
              </div>
              <div className="flex items-center gap-3">
                <span className={`rounded-full px-3 py-1 text-caption ${statusLabels[request.status].tone}`}>
                  {statusLabels[request.status].label}
                </span>
                {request.status === 'pending' ? (
                  <form action={cancelEnrollmentRequestAction}>
                    <input type="hidden" name="requestId" value={request.id} />
                    <button type="submit" className="text-body-sm text-link hover:text-link-hover">
                      Cancelar
                    </button>
                  </form>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
