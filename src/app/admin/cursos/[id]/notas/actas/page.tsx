import type { Metadata, Route } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { z } from 'zod'
import { requireRole } from '@/shared/auth/session'
import { EmptyState } from '@/shared/ui/empty-state'
import {
  getCourseGrading,
  listGradeCorrections,
  listGradeRecords,
} from '@/modules/grading/services'
import {
  cancelGradeCorrectionAction,
  requestGradeCorrectionAction,
} from '@/modules/grading/actions'
import { conditionLabels, formatGrade, formatPercent } from '@/modules/grading/format'
import { ActionForm } from '@/modules/grading/components/action-form'
import { ConditionBadge } from '@/modules/grading/components/condition-badge'
import { ACADEMY_TIME_ZONE } from '@/shared/time/academy-time'

export const metadata: Metadata = { title: 'Actas del curso' }

const dateFormat = new Intl.DateTimeFormat('es-AR', {
  dateStyle: 'long',
  timeStyle: 'short',
  timeZone: ACADEMY_TIME_ZONE,
})
const input =
  'min-h-10 rounded-md border border-line-control bg-surface px-3 text-body-sm text-fg focus-visible:border-focus focus-visible:outline-none'
const statusLabels = {
  pending: 'Pendiente',
  approved: 'Aprobada',
  rejected: 'Rechazada',
  cancelled: 'Cancelada',
} as const

type Props = { params: Promise<{ id: string }> }

export default async function GradeRecordsPage({ params }: Props) {
  const { id } = await params
  const session = await requireRole(['admin', 'teacher'], `/admin/cursos/${id}/notas/actas`)
  if (!z.uuid().safeParse(id).success) notFound()
  const [grading, records, corrections] = await Promise.all([
    getCourseGrading(id),
    listGradeRecords(id),
    listGradeCorrections({ courseId: id }),
  ])
  if (!grading) notFound()

  return (
    <div className="flex flex-col gap-10">
      <header>
        <Link
          href={`/admin/cursos/${id}/notas` as Route}
          className="text-body-sm text-link hover:text-link-hover"
        >
          ← Calificaciones de {grading.courseTitle}
        </Link>
        <h1 className="mt-2 text-h1-mobile sm:text-h1">Actas y correcciones</h1>
        <p className="mt-1 max-w-prose text-body-sm text-fg-secondary">
          Las actas cerradas no se editan. Para cambiar una nota, pedí una corrección con el motivo:
          la aplica un administrador cuando la aprueba, y queda registrada.
        </p>
      </header>

      {corrections.length > 0 ? (
        <section aria-labelledby="correcciones" className="flex flex-col gap-3">
          <h2 id="correcciones" className="text-h3">
            Correcciones pedidas
          </h2>
          <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
            {corrections.map((correction) => (
              <li
                key={correction.id}
                className="flex flex-wrap items-start justify-between gap-3 px-5 py-3 text-body-sm"
              >
                <div className="max-w-prose">
                  <p className="text-fg">
                    {correction.studentName} · acta N.º {correction.recordNumber}:{' '}
                    {formatGrade(correction.previousGrade)} (
                    {conditionLabels[correction.previousCondition]}) →{' '}
                    {formatGrade(correction.newGrade)} ({conditionLabels[correction.newCondition]})
                  </p>
                  <p className="text-fg-secondary">{correction.reason}</p>
                  <p className="text-caption text-fg-muted">
                    Pedida por {correction.requestedByName} el{' '}
                    {dateFormat.format(new Date(correction.requestedAt))} ·{' '}
                    {statusLabels[correction.status]}
                    {correction.reviewNote ? ` · ${correction.reviewNote}` : ''}
                  </p>
                </div>
                {correction.status === 'pending' &&
                correction.requestedBy === session.profile.id ? (
                  <ActionForm
                    action={cancelGradeCorrectionAction}
                    submitLabel="Cancelar pedido"
                    pendingLabel="Cancelando…"
                    tone="danger"
                  >
                    <input type="hidden" name="courseId" value={id} />
                    <input type="hidden" name="correctionId" value={correction.id} />
                  </ActionForm>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {records.length === 0 ? (
        <EmptyState
          title="Todavía no hay actas cerradas"
          description="Cuando cierres el acta desde Calificaciones, va a aparecer acá con la nota de cada alumno."
        />
      ) : (
        records.map((record) => (
          <section
            key={record.id}
            aria-labelledby={`acta-${record.number}`}
            className="flex flex-col gap-3"
          >
            <div>
              <h2 id={`acta-${record.number}`} className="text-h3">
                Acta N.º {record.number}
              </h2>
              <p className="text-caption text-fg-muted">
                Cerrada el {dateFormat.format(new Date(record.closedAt))} · aprueba con{' '}
                {formatGrade(record.passingGrade)} sobre {formatGrade(record.scaleMax)}
              </p>
            </div>
            <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
              {record.lines.map((line) => (
                <li key={line.studentId} className="flex flex-col gap-3 px-5 py-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-body text-fg">
                      {line.fullName}
                      {line.correctedAt ? (
                        <span className="ml-2 text-caption text-fg-muted">corregida</span>
                      ) : null}
                    </p>
                    <div className="flex items-center gap-3">
                      <span className="text-body text-fg">
                        {formatGrade(line.finalGrade, record.decimals)}
                      </span>
                      {line.attendancePercent !== null ? (
                        <span className="text-caption text-fg-muted">
                          asistencia {formatPercent(line.attendancePercent)}
                        </span>
                      ) : null}
                      <ConditionBadge condition={line.condition} />
                    </div>
                  </div>
                  <details className="text-body-sm">
                    <summary className="cursor-pointer text-link hover:text-link-hover">
                      Pedir corrección
                    </summary>
                    <div className="mt-3">
                      <ActionForm
                        action={requestGradeCorrectionAction}
                        submitLabel="Enviar pedido"
                        pendingLabel="Enviando…"
                      >
                        <input type="hidden" name="courseId" value={id} />
                        <input type="hidden" name="recordId" value={record.id} />
                        <input type="hidden" name="studentId" value={line.studentId} />
                        <label className="flex flex-col gap-1 text-caption text-fg-muted">
                          Nota corregida
                          <input name="newGrade" inputMode="decimal" className={`${input} w-24`} />
                        </label>
                        <label className="flex flex-col gap-1 text-caption text-fg-muted">
                          Condición
                          <select
                            name="newCondition"
                            defaultValue={line.condition}
                            className={input}
                          >
                            <option value="approved">Aprobado</option>
                            <option value="failed">Desaprobado</option>
                            <option value="absent">Ausente (sin nota)</option>
                          </select>
                        </label>
                        <label className="flex min-w-64 flex-1 flex-col gap-1 text-caption text-fg-muted">
                          Motivo
                          <input
                            name="reason"
                            maxLength={1000}
                            placeholder="Ej.: error de carga en el segundo parcial"
                            className={input}
                          />
                        </label>
                      </ActionForm>
                    </div>
                  </details>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  )
}
