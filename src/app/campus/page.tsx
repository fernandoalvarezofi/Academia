import type { Metadata } from 'next'
import { requireRole } from '@/shared/auth/session'
import { getStudentDashboard } from '@/modules/progress/services'
import Link from 'next/link'
import type { Route } from 'next'
import { EmptyState } from '@/shared/ui/empty-state'
import { UpcomingLiveClasses } from '@/modules/live-classes/components/upcoming-live-classes'
import { listUpcomingLiveClasses } from '@/modules/live-classes/services'

export const metadata: Metadata = { title: 'Mi panel' }

const dateFormat = new Intl.DateTimeFormat('es-AR', { dateStyle: 'long' })

export default async function CampusDashboardPage() {
  const session = await requireRole(['student'], '/campus')
  const [{ courses, resume }, liveClasses] = await Promise.all([
    getStudentDashboard(session.profile.id),
    listUpcomingLiveClasses(),
  ])
  const firstName = session.profile.fullName.split(' ')[0]

  return (
    <div className="flex flex-col gap-8">
      <header>
        <p className="font-mono text-overline text-fg-muted uppercase">Campus</p>
        <h1 className="mt-2 text-h1-mobile sm:text-h1">Hola, {firstName}</h1>
      </header>

      {resume ? (
        <section aria-labelledby="resume-title">
          <Link
            href={`/campus/cursos/${resume.courseId}/lecciones/${resume.lessonId}` as Route}
            className="group flex flex-wrap items-center justify-between gap-4 rounded-lg border border-line bg-surface p-5 hover:border-line-strong"
          >
            <span>
              <span
                id="resume-title"
                className="block font-mono text-overline text-fg-muted uppercase"
              >
                Seguí donde dejaste
              </span>
              <span className="mt-2 block text-h4 text-fg">{resume.lessonTitle}</span>
              <span className="block text-body-sm text-fg-secondary">
                {resume.courseTitle} · visto el {dateFormat.format(new Date(resume.lastViewedAt))}
              </span>
            </span>
            <span className="inline-flex min-h-10 items-center rounded-full bg-action px-4 text-label text-fg-on-action group-hover:bg-action-hover">
              Continuar
            </span>
          </Link>
        </section>
      ) : null}

      <UpcomingLiveClasses
        classes={liveClasses.map((item) => ({
          ...item,
          href: `/campus/cursos/${item.courseId}/lecciones/${item.lessonId}` as Route,
        }))}
        emptyText="No tenés clases en vivo programadas en tus cursos."
      />

      <section aria-labelledby="courses-title" className="flex flex-col gap-4">
        <h2 id="courses-title" className="text-h3">
          Mis cursos
        </h2>
        {courses.length === 0 ? (
          <EmptyState
            title="Todavía no tenés cursos activos"
            description="Cuando la administración confirme tu inscripción, tus cursos van a aparecer acá con tu avance."
          />
        ) : (
          <ul className="grid gap-4 md:grid-cols-2">
            {courses.map((course) => (
              <li
                key={course.courseId}
                className="flex flex-col gap-3 rounded-lg border border-line bg-surface p-5"
              >
                <div>
                  <Link
                    href={`/campus/cursos/${course.courseId}` as Route}
                    className="text-h4 text-fg hover:text-link"
                  >
                    {course.title}
                  </Link>
                  {course.summary ? (
                    <p className="mt-1 text-body-sm text-fg-secondary">{course.summary}</p>
                  ) : null}
                </div>
                <div>
                  <div
                    className="h-2 overflow-hidden rounded-full bg-subtle"
                    role="progressbar"
                    aria-label={`Avance en ${course.title}`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={course.percent}
                  >
                    <div
                      className="h-full rounded-full bg-action"
                      style={{ width: `${course.percent}%` }}
                    />
                  </div>
                  <p className="mt-2 text-caption text-fg-muted">
                    {course.completedAt
                      ? 'Curso aprobado'
                      : `${course.completedLessons} de ${course.publishedLessons} lecciones · ${course.percent} %`}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
