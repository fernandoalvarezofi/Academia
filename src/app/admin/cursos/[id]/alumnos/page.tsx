import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { notFound } from 'next/navigation'
import { z } from 'zod'
import { requireRole } from '@/shared/auth/session'
import { getCourseReport } from '@/modules/reports/course-report'
import { EmptyState } from '@/shared/ui/empty-state'

export const metadata: Metadata = { title: 'Alumnos del curso' }

const dateFormat = new Intl.DateTimeFormat('es-AR', { dateStyle: 'medium' })

type Props = { params: Promise<{ id: string }> }

export default async function CourseStudentsPage({ params }: Props) {
  const { id } = await params
  const session = await requireRole(['admin', 'teacher'], `/admin/cursos/${id}/alumnos`)
  if (!z.uuid().safeParse(id).success) notFound()
  const report = await getCourseReport(id)
  if (!report) notFound()

  const active = report.rows.filter((row) => row.status === 'active')
  const certified = report.rows.filter((row) => row.certificateCode).length
  const averagePercent = active.length ? Math.round(active.reduce((sum, row) => sum + row.percent, 0) / active.length) : 0
  const isAdmin = session.profile.role === 'admin'
  const summary = [
    { label: 'Alumnos activos', value: active.length },
    { label: 'Avance promedio', value: `${averagePercent} %` },
    { label: 'Certificados emitidos', value: certified },
  ]

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link href={`/admin/cursos/${id}` as Route} className="text-body-sm text-link hover:text-link-hover">← {report.courseTitle}</Link>
          <h1 className="mt-2 text-h1-mobile sm:text-h1">Alumnos y avance</h1>
          <p className="mt-1 text-body-sm text-fg-secondary">
            {report.lessonsPublished} lecciones publicadas · {report.quizzesPublished} evaluaciones publicadas
          </p>
        </div>
        {report.rows.length > 0 ? (
          <a
            href={`/admin/cursos/${id}/alumnos/exportar`}
            className="inline-flex min-h-11 items-center rounded-full px-5 text-label text-fg ring-1 ring-line ring-inset hover:bg-raised"
          >
            Descargar CSV
          </a>
        ) : null}
      </header>

      <dl className="grid grid-cols-3 gap-3">
        {summary.map((item) => (
          <div key={item.label} className="rounded-lg border border-line bg-surface p-4">
            <dt className="text-caption text-fg-muted">{item.label}</dt>
            <dd className="mt-1 font-display text-h2 text-fg">{item.value}</dd>
          </div>
        ))}
      </dl>

      {report.rows.length === 0 ? (
        <EmptyState title="Todavía no hay alumnos inscriptos" description="Cuando se aprueben inscripciones a este curso, vas a ver acá el avance de cada alumno." />
      ) : (
        <div className="overflow-x-auto rounded-lg border border-line bg-surface">
          <table className="w-full min-w-[44rem] text-left text-body-sm">
            <thead className="border-b border-line text-fg-muted">
              <tr>
                <th scope="col" className="px-4 py-3 font-normal">Alumno</th>
                <th scope="col" className="px-4 py-3 font-normal">Avance</th>
                <th scope="col" className="px-4 py-3 font-normal">Evaluaciones</th>
                <th scope="col" className="px-4 py-3 font-normal">Última actividad</th>
                <th scope="col" className="px-4 py-3 font-normal">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {report.rows.map((row) => (
                <tr key={row.studentId}>
                  <td className="px-4 py-3">
                    {isAdmin ? (
                      <Link href={`/admin/usuarios/${row.studentId}` as Route} className="text-fg hover:text-link">{row.fullName}</Link>
                    ) : (
                      <span className="text-fg">{row.fullName}</span>
                    )}
                    <span className="block text-caption text-fg-muted">{row.email}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="h-2 w-24 overflow-hidden rounded-full bg-subtle"
                        role="progressbar"
                        aria-label={`Avance de ${row.fullName}`}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={row.percent}
                      >
                        <div className="h-full rounded-full bg-action" style={{ width: `${row.percent}%` }} />
                      </div>
                      <span className="text-fg-secondary">{row.percent} %</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-fg-secondary">{row.quizzesPassed} de {report.quizzesPublished}</td>
                  <td className="px-4 py-3 text-fg-secondary">{row.lastActivityAt ? dateFormat.format(new Date(row.lastActivityAt)) : 'Sin actividad'}</td>
                  <td className="px-4 py-3">
                    {row.status === 'cancelled' ? (
                      <span className="text-fg-muted">Baja</span>
                    ) : row.certificateCode ? (
                      <span className="text-status-success-fg">Certificado</span>
                    ) : (
                      <span className="text-fg-secondary">Cursando</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
