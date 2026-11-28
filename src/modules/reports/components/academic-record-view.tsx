import Link from 'next/link'
import type { Route } from 'next'
import { programTypeLabels } from '@/modules/portal/labels'
import { EmptyState } from '@/shared/ui/empty-state'
import type { AcademicRecord } from '../academic-record'

const dateFormat = new Intl.DateTimeFormat('es-AR', { dateStyle: 'medium' })

function courseState(course: AcademicRecord['courses'][number]) {
  if (course.status === 'cancelled')
    return { label: 'Baja', tone: 'bg-status-neutral-bg text-status-neutral-fg' }
  if (course.completedAt)
    return { label: 'Aprobado', tone: 'bg-status-success-bg text-status-success-fg' }
  return { label: 'En curso', tone: 'bg-status-info-bg text-status-info-fg' }
}

export function AcademicRecordView({ record }: { record: AcademicRecord }) {
  if (record.courses.length === 0 && record.programs.length === 0) {
    return (
      <EmptyState
        title="Sin actividad académica registrada"
        description="Las inscripciones, el avance, las evaluaciones y los certificados van a aparecer acá."
      />
    )
  }

  const totals = [
    { label: 'Cursos aprobados', value: record.totals.coursesCompleted },
    { label: 'Certificados', value: record.totals.certificates },
    { label: 'Horas certificadas', value: record.totals.certifiedHours },
  ]

  return (
    <div className="flex flex-col gap-8">
      <dl className="grid grid-cols-3 gap-3">
        {totals.map((item) => (
          <div key={item.label} className="rounded-lg border border-line bg-surface p-4">
            <dt className="text-caption text-fg-muted">{item.label}</dt>
            <dd className="mt-1 font-display text-h2 text-fg">{item.value}</dd>
          </div>
        ))}
      </dl>

      {record.programs.length > 0 ? (
        <section aria-labelledby="programas-historial" className="flex flex-col gap-3">
          <h2 id="programas-historial" className="text-h3">
            Programas
          </h2>
          <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
            {record.programs.map((program) => (
              <li
                key={program.programId}
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-body-sm"
              >
                <span>
                  <span className="text-body text-fg">{program.title}</span>
                  <span className="block text-caption text-fg-muted">
                    {programTypeLabels[program.type].singular} · inscripción{' '}
                    {dateFormat.format(new Date(program.enrolledAt))}
                  </span>
                </span>
                <span className="text-fg-secondary">
                  {program.status === 'cancelled'
                    ? 'Baja'
                    : program.completedAt
                      ? `Finalizado el ${dateFormat.format(new Date(program.completedAt))}`
                      : 'En curso'}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {record.courses.length > 0 ? (
        <section aria-labelledby="cursos-historial" className="flex flex-col gap-3">
          <h2 id="cursos-historial" className="text-h3">
            Cursos
          </h2>
          <ul className="flex flex-col gap-3">
            {record.courses.map((course) => {
              const state = courseState(course)
              const percent = course.lessonsPublished
                ? Math.round((course.lessonsCompleted / course.lessonsPublished) * 100)
                : 0
              return (
                <li
                  key={course.courseId}
                  className="flex break-inside-avoid flex-col gap-3 rounded-lg border border-line bg-surface p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-h4 text-fg">{course.title}</p>
                      <p className="text-caption text-fg-muted">
                        Inscripción {dateFormat.format(new Date(course.enrolledAt))}
                        {course.completedAt
                          ? ` · aprobado el ${dateFormat.format(new Date(course.completedAt))}`
                          : ''}
                        {course.hours ? ` · ${course.hours} h` : ''}
                      </p>
                    </div>
                    <span className={`rounded-full px-2.5 py-0.5 text-caption ${state.tone}`}>
                      {state.label}
                    </span>
                  </div>
                  {course.status === 'active' ? (
                    <p className="text-body-sm text-fg-secondary">
                      Lecciones: {course.lessonsCompleted} de {course.lessonsPublished} ({percent}{' '}
                      %)
                    </p>
                  ) : null}
                  {course.quizzes.length > 0 ? (
                    <table className="w-full text-left text-body-sm">
                      <caption className="sr-only">Evaluaciones de {course.title}</caption>
                      <thead className="text-caption text-fg-muted">
                        <tr>
                          <th scope="col" className="py-1 font-normal">
                            Evaluación
                          </th>
                          <th scope="col" className="py-1 font-normal">
                            Intentos
                          </th>
                          <th scope="col" className="py-1 font-normal">
                            Mejor nota
                          </th>
                          <th scope="col" className="py-1 font-normal">
                            Estado
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {course.quizzes.map((quiz) => (
                          <tr key={quiz.title}>
                            <td className="py-1.5 text-fg">{quiz.title}</td>
                            <td className="py-1.5 text-fg-secondary">{quiz.attempts}</td>
                            <td className="py-1.5 text-fg-secondary">
                              {quiz.bestScore === null ? '—' : `${quiz.bestScore} %`}
                            </td>
                            <td
                              className={`py-1.5 ${quiz.passed ? 'text-status-success-fg' : 'text-fg-muted'}`}
                            >
                              {quiz.passed
                                ? 'Aprobada'
                                : quiz.attempts
                                  ? 'No aprobada'
                                  : 'Pendiente'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : null}
                  {course.certificateCode ? (
                    <Link
                      href={`/certificados/${course.certificateCode}` as Route}
                      className="self-start font-mono text-label text-link hover:text-link-hover"
                    >
                      Certificado {course.certificateCode}
                    </Link>
                  ) : null}
                </li>
              )
            })}
          </ul>
        </section>
      ) : null}
    </div>
  )
}
