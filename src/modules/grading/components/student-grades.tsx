import { EmptyState } from '@/shared/ui/empty-state'
import { componentKindLabels, formatGrade, formatPercent } from '../format'
import type { StudentCourseGrades } from '../services'
import { ConditionBadge } from './condition-badge'

const dateFormat = new Intl.DateTimeFormat('es-AR', { dateStyle: 'medium' })

function CourseGrades({ course }: { course: StudentCourseGrades }) {
  const closed = course.finalCondition !== null
  const grade = closed ? course.finalGrade : course.provisionalGrade
  const condition = course.finalCondition ?? course.provisionalCondition
  const totalWeight = course.components.reduce((sum, item) => sum + item.weight, 0)

  return (
    <li className="flex break-inside-avoid flex-col gap-4 rounded-lg border border-line bg-surface p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-h4 text-fg">{course.courseTitle}</p>
          <p className="text-caption text-fg-muted">
            Escala {formatGrade(course.scaleMin)} a {formatGrade(course.scaleMax)} · aprueba con{' '}
            {formatGrade(course.passingGrade)}
            {course.minAttendancePercent
              ? ` · asistencia mínima ${course.minAttendancePercent} %`
              : ''}
          </p>
        </div>
        <div className="flex flex-col items-end gap-1.5 text-right">
          <p className="font-display text-h2 text-fg">
            {formatGrade(grade)}
            <span className="text-body text-fg-muted"> / {formatGrade(course.scaleMax)}</span>
          </p>
          <ConditionBadge condition={condition} provisional={!closed} />
        </div>
      </div>

      {course.components.length > 0 ? (
        <table className="w-full text-left text-body-sm">
          <caption className="sr-only">Detalle de la nota de {course.courseTitle}</caption>
          <thead className="text-caption text-fg-muted">
            <tr>
              <th scope="col" className="py-1 font-normal">
                Instancia
              </th>
              <th scope="col" className="py-1 font-normal">
                Peso
              </th>
              <th scope="col" className="py-1 text-right font-normal">
                Nota
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {course.components.map((item) => (
              <tr key={item.id}>
                <td className="py-1.5 text-fg">
                  {item.title}
                  <span className="block text-caption text-fg-muted">
                    {componentKindLabels[item.kind]}
                    {item.required ? ' · obligatoria' : ''}
                  </span>
                  {item.feedback ? (
                    <span className="mt-1 block border-l-2 border-line-strong pl-2 text-body-sm text-fg-secondary">
                      Devolución: {item.feedback}
                    </span>
                  ) : null}
                </td>
                <td className="py-1.5 text-fg-secondary">
                  {totalWeight > 0 ? `${Math.round((item.weight / totalWeight) * 100)} %` : '—'}
                </td>
                <td className="py-1.5 text-right text-fg">
                  {item.kind === 'attendance'
                    ? formatPercent(item.percent)
                    : formatGrade(item.grade)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}

      <p className="text-caption text-fg-muted">
        {closed
          ? `Nota definitiva · acta N.º ${course.recordNumber}${course.closedAt ? ` del ${dateFormat.format(new Date(course.closedAt))}` : ''}`
          : 'Nota provisoria, calculada con las notas publicadas hasta ahora. Pasa a definitiva cuando el docente cierra el acta.'}
        {course.attendancePercent !== null
          ? ` · asistencia ${formatPercent(course.attendancePercent)}`
          : ''}
      </p>
    </li>
  )
}

export function StudentGrades({ courses }: { courses: StudentCourseGrades[] }) {
  if (courses.length === 0) {
    return (
      <EmptyState
        title="Todavía no hay calificaciones"
        description="Cuando tus cursos usen el sistema de notas, vas a ver acá cada instancia, tu nota final y el acta."
      />
    )
  }
  return (
    <ul className="flex flex-col gap-3">
      {courses.map((course) => (
        <CourseGrades key={course.courseId} course={course} />
      ))}
    </ul>
  )
}
