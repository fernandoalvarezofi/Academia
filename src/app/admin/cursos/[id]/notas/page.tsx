import type { Metadata, Route } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { z } from 'zod'
import { requireRole } from '@/shared/auth/session'
import { EmptyState } from '@/shared/ui/empty-state'
import { getCourseGrading, getGradebook } from '@/modules/grading/services'
import {
  addGradeComponentAction,
  closeGradeRecordAction,
  deleteGradeComponentAction,
  saveGradingSchemeAction,
  setComponentPublishedAction,
} from '@/modules/grading/actions'
import { componentKindLabels, formatGrade, formatPercent } from '@/modules/grading/format'
import { ActionForm } from '@/modules/grading/components/action-form'
import { ConditionBadge } from '@/modules/grading/components/condition-badge'

export const metadata: Metadata = { title: 'Calificaciones del curso' }

const input =
  'min-h-10 rounded-md border border-line-control bg-surface px-3 text-body-sm text-fg focus-visible:border-focus focus-visible:outline-none'
const label = 'flex flex-col gap-1 text-caption text-fg-muted'

type Props = { params: Promise<{ id: string }> }

export default async function CourseGradesPage({ params }: Props) {
  const { id } = await params
  await requireRole(['admin', 'teacher'], `/admin/cursos/${id}/notas`)
  if (!z.uuid().safeParse(id).success) notFound()
  const [grading, gradebook] = await Promise.all([getCourseGrading(id), getGradebook(id)])
  if (!grading || !gradebook) notFound()

  const { scheme, components, quizzes } = grading
  const totalWeight = components.reduce((sum, item) => sum + item.weight, 0)
  const availableQuizzes = quizzes.filter(
    (quiz) => !components.some((component) => component.quizId === quiz.id),
  )
  const pending = gradebook.filter((row) => row.closedCondition !== 'approved')

  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link
            href={`/admin/cursos/${id}` as Route}
            className="text-body-sm text-link hover:text-link-hover"
          >
            ← {grading.courseTitle}
          </Link>
          <h1 className="mt-2 text-h1-mobile sm:text-h1">Calificaciones</h1>
        </div>
        {scheme ? (
          <Link
            href={`/admin/cursos/${id}/notas/actas` as Route}
            className="inline-flex min-h-11 items-center rounded-full px-5 text-label text-fg ring-1 ring-line ring-inset hover:bg-raised"
          >
            Actas y correcciones
          </Link>
        ) : null}
      </header>

      <section aria-labelledby="escala" className="flex flex-col gap-4">
        <div>
          <h2 id="escala" className="text-h3">
            Escala del curso
          </h2>
          <p className="mt-1 max-w-prose text-body-sm text-fg-secondary">
            {scheme
              ? 'Podés cambiarla en cualquier momento: las notas se guardan en porcentaje y las actas cerradas conservan la escala con la que se cerraron.'
              : 'Al activar el sistema de notas, el certificado del curso se emite cuando cerrás el acta con el alumno aprobado, en lugar de emitirse solo al aprobar los cuestionarios.'}
          </p>
        </div>
        <ActionForm
          action={saveGradingSchemeAction}
          submitLabel={scheme ? 'Guardar escala' : 'Activar sistema de notas'}
          pendingLabel="Guardando…"
          tone={scheme ? 'secondary' : 'primary'}
        >
          <input type="hidden" name="courseId" value={id} />
          <label className={label}>
            Nota mínima
            <input
              name="scaleMin"
              inputMode="decimal"
              defaultValue={scheme?.scaleMin ?? 1}
              className={`${input} w-24`}
            />
          </label>
          <label className={label}>
            Nota máxima
            <input
              name="scaleMax"
              inputMode="decimal"
              defaultValue={scheme?.scaleMax ?? 10}
              className={`${input} w-24`}
            />
          </label>
          <label className={label}>
            Aprueba con
            <input
              name="passingGrade"
              inputMode="decimal"
              defaultValue={scheme?.passingGrade ?? 6}
              className={`${input} w-24`}
            />
          </label>
          <label className={label}>
            Decimales
            <select name="decimals" defaultValue={scheme?.decimals ?? 0} className={input}>
              <option value="0">Sin decimales</option>
              <option value="1">1 decimal</option>
              <option value="2">2 decimales</option>
            </select>
          </label>
          <label className={label}>
            Asistencia mínima (%)
            <input
              name="minAttendance"
              inputMode="numeric"
              placeholder="No se exige"
              defaultValue={scheme?.minAttendancePercent ?? ''}
              className={`${input} w-32`}
            />
          </label>
        </ActionForm>
      </section>

      {scheme ? (
        <>
          <section aria-labelledby="instancias" className="flex flex-col gap-4">
            <div>
              <h2 id="instancias" className="text-h3">
                Instancias de evaluación
              </h2>
              <p className="mt-1 max-w-prose text-body-sm text-fg-secondary">
                La nota final es el promedio ponderado por el peso de cada instancia. Si el alumno
                no aprueba una instancia obligatoria, desaprueba el curso aunque el promedio
                alcance.
              </p>
            </div>
            {components.length > 0 ? (
              <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
                {components.map((component) => (
                  <li
                    key={component.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-3"
                  >
                    <div>
                      <p className="text-body text-fg">{component.title}</p>
                      <p className="text-caption text-fg-muted">
                        {componentKindLabels[component.kind]} · peso{' '}
                        {totalWeight > 0 ? Math.round((component.weight / totalWeight) * 100) : 0} %
                        {component.required ? ' · obligatoria' : ''}
                        {component.kind === 'manual'
                          ? component.publishedAt
                            ? ' · publicada para los alumnos'
                            : ' · sin publicar'
                          : ''}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-start gap-2">
                      {component.kind === 'manual' ? (
                        <>
                          <Link
                            href={`/admin/cursos/${id}/notas/${component.id}` as Route}
                            className="inline-flex min-h-10 items-center rounded-full bg-action px-4 text-label text-fg-on-action hover:bg-action-hover"
                          >
                            Cargar notas
                          </Link>
                          <ActionForm
                            action={setComponentPublishedAction}
                            submitLabel={component.publishedAt ? 'Ocultar' : 'Publicar'}
                            pendingLabel="…"
                          >
                            <input type="hidden" name="courseId" value={id} />
                            <input type="hidden" name="componentId" value={component.id} />
                            <input
                              type="hidden"
                              name="publish"
                              value={component.publishedAt ? 'false' : 'true'}
                            />
                          </ActionForm>
                        </>
                      ) : null}
                      <ActionForm
                        action={deleteGradeComponentAction}
                        submitLabel="Quitar"
                        pendingLabel="Quitando…"
                        tone="danger"
                      >
                        <input type="hidden" name="courseId" value={id} />
                        <input type="hidden" name="componentId" value={component.id} />
                      </ActionForm>
                    </div>
                  </li>
                ))}
              </ul>
            ) : null}
            <ActionForm
              action={addGradeComponentAction}
              submitLabel="Agregar instancia"
              pendingLabel="Agregando…"
            >
              <input type="hidden" name="courseId" value={id} />
              <label className={`${label} min-w-48 flex-1`}>
                Nombre
                <input
                  name="title"
                  maxLength={120}
                  placeholder="Ej.: Primer parcial"
                  className={input}
                />
              </label>
              <label className={label}>
                Tipo
                <select name="kind" defaultValue="manual" className={input}>
                  <option value="manual">Nota del docente</option>
                  <option value="quiz" disabled={availableQuizzes.length === 0}>
                    Cuestionario
                  </option>
                  <option value="attendance">Asistencia a clases en vivo</option>
                </select>
              </label>
              {availableQuizzes.length > 0 ? (
                <label className={label}>
                  Cuestionario (si el tipo es cuestionario)
                  <select name="quizId" defaultValue="" className={input}>
                    <option value="">—</option>
                    {availableQuizzes.map((quiz) => (
                      <option key={quiz.id} value={quiz.id}>
                        {quiz.title}
                      </option>
                    ))}
                  </select>
                </label>
              ) : (
                <input type="hidden" name="quizId" value="" />
              )}
              <label className={label}>
                Peso
                <input
                  name="weight"
                  inputMode="decimal"
                  defaultValue="25"
                  className={`${input} w-20`}
                />
              </label>
              <label className="flex min-h-10 items-center gap-2 text-body-sm text-fg">
                <input type="checkbox" name="required" className="size-4" />
                Obligatoria
              </label>
            </ActionForm>
          </section>

          <section aria-labelledby="planilla" className="flex flex-col gap-4">
            <h2 id="planilla" className="text-h3">
              Planilla
            </h2>
            {gradebook.length === 0 ? (
              <EmptyState
                title="Todavía no hay alumnos inscriptos"
                description="Cuando haya inscripciones activas, la planilla calcula la nota de cada alumno."
              />
            ) : components.length === 0 ? (
              <EmptyState
                title="Agregá instancias de evaluación"
                description="La planilla se arma con las instancias que definas arriba."
              />
            ) : (
              <div className="overflow-x-auto rounded-lg border border-line bg-surface">
                <table className="w-full min-w-[40rem] text-left text-body-sm">
                  <caption className="sr-only">
                    Planilla de calificaciones de {grading.courseTitle}
                  </caption>
                  <thead className="border-b border-line text-fg-muted">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-normal">
                        Alumno
                      </th>
                      {components.map((component) => (
                        <th
                          key={component.id}
                          scope="col"
                          className="px-4 py-3 text-right font-normal"
                        >
                          {component.title}
                        </th>
                      ))}
                      {scheme.minAttendancePercent ? (
                        <th scope="col" className="px-4 py-3 text-right font-normal">
                          Asistencia
                        </th>
                      ) : null}
                      <th scope="col" className="px-4 py-3 text-right font-normal">
                        Final
                      </th>
                      <th scope="col" className="px-4 py-3 font-normal">
                        Condición
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {gradebook.map((row) => (
                      <tr key={row.studentId}>
                        <th scope="row" className="px-4 py-3 font-normal">
                          <span className="text-fg">{row.fullName}</span>
                          <span className="block text-caption text-fg-muted">{row.email}</span>
                        </th>
                        {components.map((component) => {
                          const item = row.components.find((result) => result.id === component.id)
                          return (
                            <td
                              key={component.id}
                              className="px-4 py-3 text-right text-fg-secondary"
                            >
                              {component.kind === 'attendance'
                                ? formatPercent(item?.percent)
                                : formatGrade(item?.grade, scheme.decimals)}
                            </td>
                          )
                        })}
                        {scheme.minAttendancePercent ? (
                          <td className="px-4 py-3 text-right text-fg-secondary">
                            {formatPercent(row.attendancePercent)}
                          </td>
                        ) : null}
                        <td className="px-4 py-3 text-right text-body text-fg">
                          {formatGrade(row.finalGrade, scheme.decimals)}
                        </td>
                        <td className="px-4 py-3">
                          {row.closedCondition === 'approved' ? (
                            <span className="text-caption text-status-success-fg">
                              Aprobado · acta N.º {row.recordNumber}
                            </span>
                          ) : (
                            <ConditionBadge condition={row.condition} provisional />
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {components.length > 0 && pending.length > 0 ? (
            <section
              aria-labelledby="cierre"
              className="flex flex-col gap-4 rounded-lg border border-line bg-sunken p-5"
            >
              <div>
                <h2 id="cierre" className="text-h3">
                  Cerrar acta
                </h2>
                <p className="mt-1 max-w-prose text-body-sm text-fg-secondary">
                  {pending.length === 1
                    ? 'Se va a incluir 1 alumno'
                    : `Se van a incluir ${pending.length} alumnos`}{' '}
                  con la nota y la condición que muestra la planilla. Los aprobados reciben su
                  certificado. Después del cierre, cualquier cambio se pide como corrección y lo
                  tiene que aprobar un administrador.
                </p>
              </div>
              <ActionForm
                action={closeGradeRecordAction}
                submitLabel="Cerrar acta"
                pendingLabel="Cerrando acta…"
                tone="primary"
              >
                <input type="hidden" name="courseId" value={id} />
                <label className="flex min-h-10 items-center gap-2 text-body-sm text-fg">
                  <input type="checkbox" name="confirm" className="size-4" />
                  Revisé la planilla y quiero cerrar el acta
                </label>
              </ActionForm>
            </section>
          ) : null}
        </>
      ) : null}
    </div>
  )
}
