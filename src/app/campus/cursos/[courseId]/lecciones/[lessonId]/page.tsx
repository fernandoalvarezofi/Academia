import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { notFound } from 'next/navigation'
import { z } from 'zod'
import {
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Download,
  FileText,
  ListVideo,
  MessageCircleQuestion,
  Radio,
} from 'lucide-react'
import { requireRole } from '@/shared/auth/session'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import { getLessonView } from '@/modules/progress/lessons'
import { completeLessonAction } from '@/modules/progress/actions'
import { CourseOutline, CourseProgressBar } from '@/modules/progress/components/course-outline'
import { startCourseThreadAction } from '@/modules/messaging/actions'
import { isLiveRoomEnabled } from '@/modules/live-classes/room'
import { liveStatus } from '@/modules/live-classes/status'
import { LiveStatusBadge } from '@/modules/live-classes/components/live-status-badge'
import { academyDateTime } from '@/shared/time/academy-time'
import { SubmitButton } from '@/shared/ui/submit-button'

export const metadata: Metadata = { title: 'Lección' }

const secondaryButton =
  'inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-label text-fg ring-1 ring-line ring-inset hover:bg-raised'

type Props = { params: Promise<{ courseId: string; lessonId: string }> }

export default async function LessonPage({ params }: Props) {
  const { courseId, lessonId } = await params
  const session = await requireRole(['student'], `/campus/cursos/${courseId}/lecciones/${lessonId}`)
  if (!z.uuid().safeParse(courseId).success || !z.uuid().safeParse(lessonId).success) notFound()

  const view = await getLessonView(courseId, lessonId, session.profile.id)
  if (!view) notFound()

  const supabase = await createSupabaseServerClient()
  await supabase.rpc('record_lesson_progress', { p_lesson_id: lessonId, p_completed: false })

  const { lesson, course } = view
  const liveRoomEnabled = isLiveRoomEnabled()
  const lessonHref = (id: string) => `/campus/cursos/${courseId}/lecciones/${id}` as Route
  const paragraphs = (lesson.description ?? '')
    .split(/\n{2,}/)
    .map((text) => text.trim())
    .filter(Boolean)

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
      <article className="flex min-w-0 flex-col gap-6">
        <header>
          <Link
            href={`/campus/cursos/${courseId}` as Route}
            className="text-body-sm text-link hover:text-link-hover"
          >
            ← {course.title}
          </Link>
          {view.moduleTitle ? (
            <p className="mt-3 font-mono text-overline text-fg-accent uppercase">
              {view.moduleTitle}
            </p>
          ) : null}
          <h1 className="mt-1 text-h2-mobile text-fg sm:text-h2">{lesson.title}</h1>
        </header>

        {lesson.type === 'video' ? (
          view.videoEmbedUrl ? (
            <div className="aspect-video overflow-hidden rounded-2xl bg-ink-900 shadow-raised">
              <iframe
                src={view.videoEmbedUrl}
                title={lesson.title}
                loading="lazy"
                allow="accelerometer; gyroscope; encrypted-media; picture-in-picture"
                allowFullScreen
                className="size-full border-0"
              />
            </div>
          ) : (
            <div className="flex aspect-video flex-col items-center justify-center gap-2 rounded-2xl surface-dark px-6 text-center">
              <p className="text-h4 text-fg">El video de esta clase todavía no está disponible</p>
              <p className="text-body-sm text-fg-secondary">
                Mientras tanto, podés revisar la descripción y los materiales.
              </p>
            </div>
          )
        ) : null}

        {lesson.type === 'live_session' ? (
          <div className="flex flex-col gap-4 rounded-2xl surface-dark p-6 sm:p-8">
            <p className="flex flex-wrap items-center gap-3 text-h4 text-fg">
              <Radio aria-hidden="true" className="size-5 text-fg-accent" />
              Clase en vivo
              <LiveStatusBadge status={liveStatus(lesson.scheduled_at, new Date())} />
            </p>
            <p className="text-body text-fg-secondary">
              {lesson.scheduled_at
                ? academyDateTime.format(new Date(lesson.scheduled_at))
                : 'El horario todavía no está confirmado.'}
            </p>
            {liveRoomEnabled || lesson.external_url ? (
              <div className="flex flex-wrap gap-3">
                {liveRoomEnabled ? (
                  <Link
                    href={`/campus/cursos/${courseId}/lecciones/${lessonId}/aula` as Route}
                    className="inline-flex min-h-11 items-center rounded-full bg-action px-5 text-label text-fg-on-action hover:bg-action-hover"
                  >
                    Entrar al aula virtual
                  </Link>
                ) : null}
                {lesson.external_url ? (
                  <a
                    href={lesson.external_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      liveRoomEnabled
                        ? 'inline-flex min-h-11 items-center rounded-full px-5 text-label text-fg ring-1 ring-line-strong ring-inset hover:bg-raised'
                        : 'inline-flex min-h-11 items-center rounded-full bg-action px-5 text-label text-fg-on-action hover:bg-action-hover'
                    }
                  >
                    {liveRoomEnabled ? 'Enlace alternativo' : 'Entrar a la clase'}
                  </a>
                ) : null}
              </div>
            ) : (
              <p className="text-body-sm text-fg-secondary">
                El acceso a la clase se habilita cuando el docente lo configure.
              </p>
            )}
          </div>
        ) : null}

        {lesson.type === 'resource' ? (
          <div className="flex items-center gap-4 rounded-2xl border border-line bg-sunken p-5">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-raised text-fg-accent ring-1 ring-line">
              <FileText aria-hidden="true" className="size-5" />
            </span>
            <p className="text-body text-fg-secondary">
              Lectura: revisá el contenido y los materiales de esta lección.
            </p>
          </div>
        ) : null}

        <nav
          aria-label="Navegación entre lecciones"
          className="flex flex-wrap items-center justify-between gap-3 border-y border-line py-4"
        >
          {view.previousLessonId ? (
            <Link href={lessonHref(view.previousLessonId)} className={secondaryButton}>
              <ChevronLeft aria-hidden="true" className="size-4" />
              Anterior
            </Link>
          ) : (
            <span />
          )}
          <div className="flex flex-wrap items-center gap-3">
            {view.completed ? (
              <span className="inline-flex items-center gap-1.5 text-label text-status-success-fg">
                <CircleCheck aria-hidden="true" className="size-4" />
                Completada
              </span>
            ) : (
              <form action={completeLessonAction}>
                <input type="hidden" name="courseId" value={courseId} />
                <input type="hidden" name="lessonId" value={lessonId} />
                {view.nextLessonId ? (
                  <input type="hidden" name="nextLessonId" value={view.nextLessonId} />
                ) : null}
                <SubmitButton pendingLabel="Guardando…">
                  {view.nextLessonId ? 'Completar y seguir' : 'Marcar como completada'}
                </SubmitButton>
              </form>
            )}
            {view.nextLessonId && view.completed ? (
              <Link
                href={lessonHref(view.nextLessonId)}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-action px-5 text-label text-fg-on-action hover:bg-action-hover"
              >
                Siguiente
                <ChevronRight aria-hidden="true" className="size-4" />
              </Link>
            ) : null}
          </div>
        </nav>

        {paragraphs.length > 0 ? (
          <section aria-labelledby="descripcion" className="flex flex-col gap-3">
            <h2 id="descripcion" className="text-h3">
              Sobre esta lección
            </h2>
            <div className="flex max-w-prose flex-col gap-4 text-body-lg text-fg-secondary">
              {paragraphs.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>
          </section>
        ) : null}

        {view.materials.length > 0 ? (
          <section aria-labelledby="materiales" className="flex flex-col gap-3">
            <h2 id="materiales" className="text-h3">
              Materiales
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {view.materials.map((material) => (
                <li key={material.id}>
                  {material.href ? (
                    <a
                      href={material.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-lg border border-line bg-surface p-4 text-body-sm text-fg hover:border-line-strong"
                    >
                      <Download aria-hidden="true" className="size-4 shrink-0 text-fg-accent" />
                      <span className="min-w-0 flex-1 truncate">{material.title}</span>
                    </a>
                  ) : (
                    <span className="flex items-center gap-3 rounded-lg border border-dashed border-line p-4 text-body-sm text-fg-muted">
                      {material.title} · no disponible
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section
          aria-labelledby="consultas"
          className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-5"
        >
          <div className="flex items-start gap-3">
            <MessageCircleQuestion
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-fg-accent"
            />
            <div>
              <h2 id="consultas" className="text-h4">
                ¿Te quedó alguna duda?
              </h2>
              <p className="text-body-sm text-fg-secondary">
                Escribile al equipo docente del curso. Te avisamos por correo cuando te respondan.
              </p>
            </div>
          </div>
          <form action={startCourseThreadAction}>
            <input type="hidden" name="courseId" value={courseId} />
            <button type="submit" className={secondaryButton}>
              Hacer una consulta
            </button>
          </form>
        </section>
      </article>

      <aside aria-label="Temario del curso" className="flex flex-col gap-4 lg:sticky lg:top-6">
        <div className="rounded-lg border border-line bg-surface p-4">
          <p className="text-label text-fg">{course.title}</p>
          <div className="mt-3">
            <CourseProgressBar course={course} />
          </div>
        </div>
        <details className="group rounded-lg border border-line bg-surface lg:hidden">
          <summary className="flex min-h-11 cursor-pointer items-center gap-2 px-4 text-label text-fg">
            <ListVideo aria-hidden="true" className="size-4" />
            Ver temario
          </summary>
          <div className="p-3">
            <CourseOutline course={course} currentLessonId={lessonId} />
          </div>
        </details>
        <div className="hidden max-h-[calc(100dvh-12rem)] overflow-y-auto pr-1 lg:block">
          <CourseOutline course={course} currentLessonId={lessonId} />
        </div>
      </aside>
    </div>
  )
}
