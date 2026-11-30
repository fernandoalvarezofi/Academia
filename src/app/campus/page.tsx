import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { ArrowRight, Award, BookOpen, CircleCheck, Lock } from 'lucide-react'
import { requireRole } from '@/shared/auth/session'
import { getStudentDashboard } from '@/modules/progress/services'
import { EmptyState } from '@/shared/ui/empty-state'
import { UpcomingLiveClasses } from '@/modules/live-classes/components/upcoming-live-classes'
import { listUpcomingLiveClasses } from '@/modules/live-classes/services'
import { getLockedCourses } from '@/modules/grading/services'

export const metadata: Metadata = { title: 'Mi panel' }

const dateFormat = new Intl.DateTimeFormat('es-AR', { dateStyle: 'long' })

export default async function CampusDashboardPage() {
  const session = await requireRole(['student'], '/campus')
  const [{ courses, resume }, liveClasses] = await Promise.all([
    getStudentDashboard(session.profile.id),
    listUpcomingLiveClasses(),
  ])
  const locked = await getLockedCourses(
    courses.map((course) => course.courseId),
    session.profile.id,
  )
  const firstName = session.profile.fullName.split(' ')[0]
  const stats = [
    {
      icon: BookOpen,
      label: 'Cursos en curso',
      value: courses.filter((course) => !course.completedAt && !locked.has(course.courseId)).length,
    },
    {
      icon: CircleCheck,
      label: 'Lecciones completadas',
      value: courses.reduce((sum, course) => sum + course.completedLessons, 0),
    },
    {
      icon: Award,
      label: 'Cursos aprobados',
      value: courses.filter((course) => course.completedAt).length,
    },
  ]

  return (
    <div className="flex flex-col gap-10">
      <header className="grid gap-6 rounded-2xl surface-dark p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="font-mono text-overline text-fg-accent uppercase">Campus</p>
          <h1 className="mt-2 text-h1-mobile text-fg sm:text-h1">Hola, {firstName}</h1>
          {resume ? (
            <div className="mt-5 flex flex-col gap-1">
              <p className="text-body-sm text-fg-secondary">Seguí donde dejaste</p>
              <p className="text-h4 text-fg">{resume.lessonTitle}</p>
              <p className="text-body-sm text-fg-secondary">
                {resume.courseTitle} · visto el {dateFormat.format(new Date(resume.lastViewedAt))}
              </p>
              <Link
                href={`/campus/cursos/${resume.courseId}/lecciones/${resume.lessonId}` as Route}
                className="mt-3 inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-action px-6 text-label text-fg-on-action hover:bg-action-hover"
              >
                Continuar
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          ) : (
            <p className="mt-3 max-w-prose text-body-lg text-fg-secondary">
              Elegí un curso para empezar. Tu avance se guarda solo en cada lección.
            </p>
          )}
        </div>
        <dl className="grid grid-cols-3 gap-3 lg:w-[26rem]">
          {stats.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex flex-col rounded-xl bg-white/5 p-4 ring-1 ring-white/10"
            >
              <Icon aria-hidden="true" className="size-4 text-fg-accent" />
              <dt className="order-last text-caption text-fg-secondary">{label}</dt>
              <dd className="mt-2 font-display text-h2 text-fg">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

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
          <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {courses.map((course) => {
              const missing = locked.get(course.courseId)
              const href = `/campus/cursos/${course.courseId}` as Route
              return (
                <li
                  key={course.courseId}
                  className={`group flex flex-col gap-4 rounded-2xl border p-5 transition-colors duration-120 ease-standard ${
                    missing
                      ? 'border-dashed border-line bg-sunken'
                      : 'border-line bg-surface hover:border-line-strong'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <Link href={href} className="text-h4 text-fg hover:text-link">
                      {course.title}
                    </Link>
                    {missing ? (
                      <Lock aria-hidden="true" className="mt-1 size-4 shrink-0 text-fg-muted" />
                    ) : course.completedAt ? (
                      <Award
                        aria-hidden="true"
                        className="mt-1 size-4 shrink-0 text-status-success-fg"
                      />
                    ) : null}
                  </div>
                  {course.summary ? (
                    <p className="text-body-sm text-fg-secondary">{course.summary}</p>
                  ) : null}
                  <div className="mt-auto flex flex-col gap-3">
                    {missing ? (
                      <p className="text-caption text-fg-muted">
                        Se habilita al aprobar: {missing.join(', ')}
                      </p>
                    ) : (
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
                    )}
                    <Link
                      href={href}
                      className="inline-flex min-h-10 items-center gap-1.5 self-start rounded-full px-4 text-label text-fg ring-1 ring-line ring-inset group-hover:bg-raised"
                    >
                      {missing
                        ? 'Ver requisitos'
                        : course.completedAt
                          ? 'Repasar'
                          : course.completedLessons > 0
                            ? 'Continuar'
                            : 'Empezar'}
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </div>
  )
}
