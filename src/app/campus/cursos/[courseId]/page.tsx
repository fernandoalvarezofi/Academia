import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { notFound } from 'next/navigation'
import { z } from 'zod'
import { ArrowRight, ClipboardCheck, GraduationCap, MessageCircleQuestion } from 'lucide-react'
import { requireRole } from '@/shared/auth/session'
import { getCourseView } from '@/modules/progress/lessons'
import {
  CourseOutline,
  CourseProgressBar,
  formatDuration,
} from '@/modules/progress/components/course-outline'
import { listStudentQuizzes } from '@/modules/assessments/services'
import { startCourseThreadAction } from '@/modules/messaging/actions'
import { EmptyState } from '@/shared/ui/empty-state'
import { getMissingPrerequisites } from '@/modules/grading/services'

export const metadata: Metadata = { title: 'Curso' }

type Props = { params: Promise<{ courseId: string }> }

function quizState(quiz: Awaited<ReturnType<typeof listStudentQuizzes>>[number]) {
  if (quiz.passed) return { text: `Aprobada · ${quiz.bestScore} %`, tone: 'text-status-success-fg' }
  if (quiz.openAttemptId) return { text: 'Intento en curso', tone: 'text-status-info-fg' }
  if (quiz.bestScore !== null)
    return { text: `Mejor nota ${quiz.bestScore} %`, tone: 'text-fg-muted' }
  return { text: 'Pendiente', tone: 'text-fg-muted' }
}

export default async function CampusCoursePage({ params }: Props) {
  const { courseId } = await params
  const session = await requireRole(['student'], `/campus/cursos/${courseId}`)
  if (!z.uuid().safeParse(courseId).success) notFound()
  const [course, quizzes, missingPrerequisites] = await Promise.all([
    getCourseView(courseId, session.profile.id),
    listStudentQuizzes(courseId, session.profile.id),
    getMissingPrerequisites(courseId, session.profile.id),
  ])
  if (!course) notFound()

  const backLink = (
    <Link href="/campus" className="text-body-sm text-link hover:text-link-hover">
      ← Mi panel
    </Link>
  )

  if (missingPrerequisites.length > 0) {
    return (
      <div className="flex flex-col gap-6">
        <header>
          {backLink}
          <h1 className="mt-2 text-h1-mobile sm:text-h1">{course.title}</h1>
        </header>
        <EmptyState
          title="Este curso se habilita cuando apruebes sus correlativas"
          description={`Te falta aprobar: ${missingPrerequisites.join(', ')}. Cuando tengas la nota aprobada en el acta, vas a ver el contenido acá.`}
        />
      </div>
    )
  }

  const totalSeconds = course.modules
    .flatMap((module) => module.lessons)
    .reduce((sum, lesson) => sum + (lesson.durationSeconds ?? 0), 0)
  const totalDuration = formatDuration(totalSeconds)
  const started = course.completedLessons > 0
  const ctaLessonId = course.nextPendingLessonId ?? course.modules[0]?.lessons[0]?.id ?? null
  const facts = [
    `${course.modules.length} ${course.modules.length === 1 ? 'módulo' : 'módulos'}`,
    `${course.totalLessons} ${course.totalLessons === 1 ? 'lección' : 'lecciones'}`,
    ...(totalDuration ? [`${totalDuration} de video`] : []),
    ...(quizzes.length
      ? [`${quizzes.length} ${quizzes.length === 1 ? 'evaluación' : 'evaluaciones'}`]
      : []),
  ]

  return (
    <div className="flex flex-col gap-8">
      <div>{backLink}</div>
      <header className="grid gap-6 rounded-2xl surface-dark p-6 sm:p-8 lg:grid-cols-[1fr_20rem] lg:items-end">
        <div>
          <p className="font-mono text-overline text-fg-accent uppercase">Curso</p>
          <h1 className="mt-2 text-h1-mobile text-fg sm:text-h1">{course.title}</h1>
          {course.summary ? (
            <p className="mt-3 max-w-prose text-body-lg text-fg-secondary">{course.summary}</p>
          ) : null}
          <p className="mt-4 text-body-sm text-fg-secondary">{facts.join(' · ')}</p>
        </div>
        <div className="flex flex-col gap-4">
          <CourseProgressBar course={course} tone="dark" />
          {ctaLessonId ? (
            <Link
              href={`/campus/cursos/${course.id}/lecciones/${ctaLessonId}` as Route}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-action px-6 text-label text-fg-on-action hover:bg-action-hover"
            >
              {course.nextPendingLessonId === null && started
                ? 'Repasar el curso'
                : started
                  ? 'Continuar donde dejaste'
                  : 'Empezar el curso'}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          ) : null}
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <section aria-labelledby="temario" className="flex flex-col gap-4">
          <h2 id="temario" className="text-h3">
            Temario
          </h2>
          {course.modules.length === 0 ? (
            <EmptyState
              title="El contenido se está preparando"
              description="Cuando el docente publique las lecciones, las vas a ver acá."
            />
          ) : (
            <CourseOutline course={course} />
          )}
        </section>

        <aside className="flex flex-col gap-4 lg:sticky lg:top-6">
          {quizzes.length > 0 ? (
            <section
              aria-labelledby="evaluaciones"
              className="rounded-lg border border-line bg-surface"
            >
              <h2
                id="evaluaciones"
                className="flex items-center gap-2 border-b border-line px-4 py-3 text-label"
              >
                <ClipboardCheck aria-hidden="true" className="size-4 text-fg-accent" />
                Evaluaciones
              </h2>
              <ul className="divide-y divide-line">
                {quizzes.map((quiz) => {
                  const state = quizState(quiz)
                  return (
                    <li key={quiz.id}>
                      <Link
                        href={`/campus/cursos/${course.id}/evaluaciones/${quiz.id}` as Route}
                        className="flex flex-col gap-0.5 px-4 py-3 text-body-sm hover:bg-raised"
                      >
                        <span className="text-fg">{quiz.title}</span>
                        <span className={`text-caption ${state.tone}`}>{state.text}</span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </section>
          ) : null}

          <Link
            href="/campus/historial"
            className="flex items-center gap-3 rounded-lg border border-line bg-surface p-4 text-body-sm hover:border-line-strong"
          >
            <GraduationCap aria-hidden="true" className="size-5 shrink-0 text-fg-accent" />
            <span className="flex-1">
              <span className="block text-label text-fg">Mis notas</span>
              <span className="text-fg-secondary">Libreta, actas y certificado analítico</span>
            </span>
          </Link>

          <form
            action={startCourseThreadAction}
            className="rounded-lg border border-line bg-surface p-4"
          >
            <input type="hidden" name="courseId" value={course.id} />
            <p className="flex items-center gap-2 text-label text-fg">
              <MessageCircleQuestion aria-hidden="true" className="size-4 text-fg-accent" />
              Consultas al equipo docente
            </p>
            <p className="mt-1 text-body-sm text-fg-secondary">
              Preguntá lo que necesites sobre el curso.
            </p>
            <button
              type="submit"
              className="mt-3 inline-flex min-h-10 items-center rounded-full px-4 text-label text-fg ring-1 ring-line ring-inset hover:bg-raised"
            >
              Hacer una consulta
            </button>
          </form>
        </aside>
      </div>
    </div>
  )
}
