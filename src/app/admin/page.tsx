import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { requireRole } from '@/shared/auth/session'
import { getAdminIndicators } from '@/modules/reports/services'
import { getTeacherCourses } from '@/modules/courses/services'
import { EmptyState } from '@/shared/ui/empty-state'
import { UpcomingLiveClasses } from '@/modules/live-classes/components/upcoming-live-classes'
import { isLiveRoomEnabled } from '@/modules/live-classes/room'
import { listUpcomingLiveClasses } from '@/modules/live-classes/services'

export const metadata: Metadata = { title: 'Panel de administración' }

const statusLabel = { draft: 'Borrador', published: 'Publicado' } as const

export default async function AdminDashboardPage() {
  const session = await requireRole(['admin', 'teacher'], '/admin')

  if (session.profile.role === 'teacher') {
    const [courses, liveClasses] = await Promise.all([
      getTeacherCourses(session.profile.id),
      listUpcomingLiveClasses(),
    ])
    const liveRoomEnabled = isLiveRoomEnabled()
    return (
      <div className="flex flex-col gap-8">
        <header>
          <p className="font-mono text-overline text-fg-muted uppercase">Docente</p>
          <h1 className="mt-2 text-h1-mobile sm:text-h1">Mis cursos</h1>
        </header>
        <UpcomingLiveClasses
          classes={liveClasses.map((item) => ({
            ...item,
            href: (liveRoomEnabled
              ? `/admin/cursos/${item.courseId}/aula/${item.lessonId}`
              : `/admin/cursos/${item.courseId}`) as Route,
          }))}
          emptyText="No tenés clases en vivo programadas. Cargá el horario en cada lección de tipo «Clase en vivo»."
        />
        {courses.length === 0 ? (
          <EmptyState
            title="Todavía no tenés cursos asignados"
            description="Cuando la administración te asigne un curso, vas a poder gestionar sus contenidos desde acá."
          />
        ) : (
          <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
            {courses.map((course) => (
              <li key={course.id}>
                <Link
                  href={`/admin/cursos/${course.id}` as Route}
                  className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-raised"
                >
                  <span className="text-body text-fg">{course.title}</span>
                  <span className="text-caption text-fg-muted">{statusLabel[course.status]}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  }

  const indicators = await getAdminIndicators()
  const items = [
    { label: 'Alumnos activos', value: indicators.activeStudents },
    { label: 'Cursos publicados', value: indicators.publishedCourses },
    { label: 'Inscripciones activas', value: indicators.activeEnrollments },
    { label: 'Solicitudes pendientes', value: indicators.pendingRequests },
  ]

  return (
    <div className="flex flex-col gap-8">
      <header>
        <p className="font-mono text-overline text-fg-muted uppercase">Administración</p>
        <h1 className="mt-2 text-h1-mobile sm:text-h1">Panel general</h1>
      </header>
      <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className="rounded-lg border border-line bg-surface p-5">
            <dt className="text-body-sm text-fg-secondary">{item.label}</dt>
            <dd className="mt-2 font-display text-h1 text-fg">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
