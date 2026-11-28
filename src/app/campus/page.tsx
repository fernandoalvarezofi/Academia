import type { Metadata } from 'next'
import { requireRole } from '@/shared/auth/session'
import { getStudentDashboard } from '@/modules/progress/services'
import Link from 'next/link'
import type { Route } from 'next'
import { EmptyState } from '@/shared/ui/empty-state'

export const metadata: Metadata = { title: 'Mi panel' }

const dateFormat = new Intl.DateTimeFormat('es-AR', { dateStyle: 'long' })

export default async function CampusDashboardPage() {
  const session = await requireRole(['student'], '/campus')
  const { courses, resume } = await getStudentDashboard(session.profile.id)
  const firstName = session.profile.fullName.split(' ')[0]

  return (
    <div className="flex flex-col gap-8">
      <header>
        <p className="font-mono text-overline uppercase text-fg-muted">Campus</p>
        <h1 className="mt-2 text-h1-mobile sm:text-h1">Hola, {firstName}</h1>
      </header>

      {resume ? (
        <section aria-labelledby="resume-title" className="rounded-lg border border-line bg-surface p-5">
          <p id="resume-title" className="font-mono text-overline uppercase text-fg-muted">
            Seguí donde dejaste
          </p>
          <p className="mt-2 text-h4 text-fg">{resume.lessonTitle}</p>
          <p className="text-body-sm text-fg-secondary">
            {resume.courseTitle} · visto el {dateFormat.format(new Date(resume.lastViewedAt))}
          </p>
        </section>
      ) : null}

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
              <li key={course.courseId} className="flex flex-col gap-3 rounded-lg border border-line bg-surface p-5">
                <div>
                  <Link href={`/campus/cursos/${course.courseId}` as Route} className="text-h4 text-fg hover:text-link">
                    {course.title}
                  </Link>
                  {course.summary ? <p className="mt-1 text-body-sm text-fg-secondary">{course.summary}</p> : null}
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
                    <div className="h-full rounded-full bg-action" style={{ width: `${course.percent}%` }} />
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
