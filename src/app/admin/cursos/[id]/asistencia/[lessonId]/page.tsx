import type { Metadata, Route } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { z } from 'zod'
import { requireRole } from '@/shared/auth/session'
import { EmptyState } from '@/shared/ui/empty-state'
import { academyDateTime, academyShortDateTime } from '@/shared/time/academy-time'
import { getAttendanceSheet } from '@/modules/grading/services'
import { saveAttendanceAction } from '@/modules/grading/actions'
import { attendanceLabels } from '@/modules/grading/format'
import { ActionForm } from '@/modules/grading/components/action-form'

export const metadata: Metadata = { title: 'Asistencia' }

type Props = { params: Promise<{ id: string; lessonId: string }> }

export default async function AttendancePage({ params }: Props) {
  const { id, lessonId } = await params
  await requireRole(['admin', 'teacher'], `/admin/cursos/${id}/asistencia/${lessonId}`)
  if (!z.uuid().safeParse(id).success || !z.uuid().safeParse(lessonId).success) notFound()
  const sheet = await getAttendanceSheet(id, lessonId)
  if (!sheet) notFound()

  return (
    <div className="flex flex-col gap-6">
      <header>
        <Link
          href={`/admin/cursos/${id}` as Route}
          className="text-body-sm text-link hover:text-link-hover"
        >
          ← Volver al curso
        </Link>
        <h1 className="mt-2 text-h1-mobile sm:text-h1">Asistencia: {sheet.lesson.title}</h1>
        <p className="mt-1 max-w-prose text-body-sm text-fg-secondary">
          {sheet.lesson.scheduled_at
            ? `Clase del ${academyDateTime.format(new Date(sheet.lesson.scheduled_at))} (hora de Argentina) · `
            : ''}
          Los alumnos que entran al aula virtual quedan presentes solos. Revisá la lista y corregí
          lo que haga falta: lo que guardes vos prevalece sobre el registro automático.
        </p>
      </header>
      {sheet.students.length === 0 ? (
        <EmptyState
          title="No hay alumnos con inscripción activa"
          description="Cuando haya alumnos inscriptos, vas a poder tomar asistencia acá."
        />
      ) : (
        <ActionForm
          action={saveAttendanceAction}
          submitLabel="Guardar asistencia"
          pendingLabel="Guardando…"
          tone="primary"
          className="flex flex-col items-start gap-4"
        >
          <input type="hidden" name="courseId" value={id} />
          <input type="hidden" name="lessonId" value={lessonId} />
          <ul className="w-full divide-y divide-line rounded-lg border border-line bg-surface">
            {sheet.students.map((student) => (
              <li
                key={student.studentId}
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-3"
              >
                <input type="hidden" name="studentId" value={student.studentId} />
                <div>
                  <p className="text-body text-fg">{student.fullName}</p>
                  <p className="text-caption text-fg-muted">
                    {student.confirmed
                      ? 'Confirmada por el docente'
                      : student.joinedAt
                        ? `Entró al aula ${academyShortDateTime.format(new Date(student.joinedAt))}`
                        : 'Sin registro'}
                  </p>
                </div>
                <fieldset className="flex flex-wrap gap-2">
                  <legend className="sr-only">Asistencia de {student.fullName}</legend>
                  {(['present', 'absent', 'excused'] as const).map((status) => (
                    <label
                      key={status}
                      className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full px-3 text-body-sm text-fg ring-1 ring-line ring-inset has-checked:bg-raised has-checked:ring-line-strong"
                    >
                      <input
                        type="radio"
                        name={`status_${student.studentId}`}
                        value={status}
                        defaultChecked={student.status === status}
                        className="size-4"
                      />
                      {attendanceLabels[status]}
                    </label>
                  ))}
                </fieldset>
              </li>
            ))}
          </ul>
        </ActionForm>
      )}
    </div>
  )
}
