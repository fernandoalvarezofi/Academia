import type { Metadata, Route } from 'next'
import Link from 'next/link'
import { requireRole } from '@/shared/auth/session'
import { EmptyState } from '@/shared/ui/empty-state'
import { ACADEMY_TIME_ZONE } from '@/shared/time/academy-time'
import { listGradeCorrections } from '@/modules/grading/services'
import { reviewGradeCorrectionAction } from '@/modules/grading/actions'
import { conditionLabels, formatGrade } from '@/modules/grading/format'
import { ActionForm } from '@/modules/grading/components/action-form'

export const metadata: Metadata = { title: 'Correcciones de notas' }

const dateFormat = new Intl.DateTimeFormat('es-AR', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: ACADEMY_TIME_ZONE,
})
const input =
  'min-h-10 rounded-md border border-line-control bg-surface px-3 text-body-sm text-fg focus-visible:border-focus focus-visible:outline-none'

export default async function GradeCorrectionsPage() {
  const session = await requireRole(['admin'], '/admin/correcciones')
  const corrections = await listGradeCorrections({ status: 'pending' })

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-h1-mobile sm:text-h1">Correcciones de notas</h1>
        <p className="mt-1 max-w-prose text-body-sm text-fg-secondary">
          Pedidos de los docentes para cambiar notas de actas cerradas. Al aprobar, el cambio se
          aplica al acta y queda registrado en la auditoría. No podés resolver los pedidos que
          hiciste vos.
        </p>
      </header>
      {corrections.length === 0 ? (
        <EmptyState
          title="No hay correcciones pendientes"
          description="Cuando un docente pida corregir una nota, el pedido va a aparecer acá."
        />
      ) : (
        <ul className="flex flex-col gap-3">
          {corrections.map((correction) => (
            <li
              key={correction.id}
              className="flex flex-col gap-4 rounded-lg border border-line bg-surface p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-h4 text-fg">{correction.studentName}</p>
                  <p className="text-caption text-fg-muted">
                    <Link
                      href={`/admin/cursos/${correction.courseId}/notas/actas` as Route}
                      className="text-link hover:text-link-hover"
                    >
                      {correction.courseTitle} · acta N.º {correction.recordNumber}
                    </Link>{' '}
                    · pedida por {correction.requestedByName} el{' '}
                    {dateFormat.format(new Date(correction.requestedAt))}
                  </p>
                </div>
                <p className="text-body text-fg">
                  {formatGrade(correction.previousGrade)}{' '}
                  <span className="text-fg-muted">
                    ({conditionLabels[correction.previousCondition]})
                  </span>{' '}
                  → {formatGrade(correction.newGrade)}{' '}
                  <span className="text-fg-muted">
                    ({conditionLabels[correction.newCondition]})
                  </span>
                </p>
              </div>
              <blockquote className="border-l-2 border-line-strong pl-3 text-body-sm text-fg-secondary">
                {correction.reason}
              </blockquote>
              {correction.requestedBy === session.profile.id ? (
                <p className="text-body-sm text-fg-muted">
                  Este pedido lo hiciste vos: lo tiene que resolver otro administrador.
                </p>
              ) : (
                <div className="flex flex-wrap gap-3">
                  <ActionForm
                    action={reviewGradeCorrectionAction}
                    submitLabel="Aprobar y aplicar"
                    pendingLabel="Aplicando…"
                    tone="primary"
                  >
                    <input type="hidden" name="correctionId" value={correction.id} />
                    <input type="hidden" name="courseId" value={correction.courseId} />
                    <input type="hidden" name="decision" value="approve" />
                    <input type="hidden" name="note" value="" />
                  </ActionForm>
                  <ActionForm
                    action={reviewGradeCorrectionAction}
                    submitLabel="Rechazar"
                    pendingLabel="Rechazando…"
                    tone="danger"
                  >
                    <input type="hidden" name="correctionId" value={correction.id} />
                    <input type="hidden" name="courseId" value={correction.courseId} />
                    <input type="hidden" name="decision" value="reject" />
                    <input
                      name="note"
                      maxLength={1000}
                      placeholder="Motivo del rechazo (opcional)"
                      aria-label="Motivo del rechazo"
                      className={`${input} min-w-64`}
                    />
                  </ActionForm>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
