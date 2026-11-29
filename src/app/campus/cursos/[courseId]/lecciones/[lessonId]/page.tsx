import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { notFound } from 'next/navigation'
import { z } from 'zod'
import { requireRole } from '@/shared/auth/session'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import { getLessonView } from '@/modules/progress/lessons'
import { completeLessonAction } from '@/modules/progress/actions'
import { isLiveRoomEnabled } from '@/modules/live-classes/room'
import { liveStatus } from '@/modules/live-classes/status'
import { LiveStatusBadge } from '@/modules/live-classes/components/live-status-badge'
import { academyDateTime } from '@/shared/time/academy-time'
import { SubmitButton } from '@/shared/ui/submit-button'

export const metadata: Metadata = { title: 'Lección' }


type Props = { params: Promise<{ courseId: string; lessonId: string }> }

export default async function LessonPage({ params }: Props) {
  const { courseId, lessonId } = await params
  const session = await requireRole(['student'], `/campus/cursos/${courseId}/lecciones/${lessonId}`)
  if (!z.uuid().safeParse(courseId).success || !z.uuid().safeParse(lessonId).success) notFound()

  const view = await getLessonView(courseId, lessonId, session.profile.id)
  if (!view) notFound()

  const supabase = await createSupabaseServerClient()
  await supabase.rpc('record_lesson_progress', { p_lesson_id: lessonId, p_completed: false })

  const { lesson } = view
  const liveRoomEnabled = isLiveRoomEnabled()
  const paragraphs = (lesson.description ?? '')
    .split(/\n{2,}/)
    .map((text) => text.trim())
    .filter(Boolean)

  return (
    <article className="mx-auto flex w-full max-w-lesson flex-col gap-6">
      <header>
        <Link
          href={`/campus/cursos/${courseId}` as Route}
          className="text-body-sm text-link hover:text-link-hover"
        >
          ← {view.courseTitle}
        </Link>
        <h1 className="mt-2 text-h1-mobile sm:text-h1">{lesson.title}</h1>
      </header>

      {lesson.type === 'video' ? (
        view.videoEmbedUrl ? (
          <div className="aspect-video overflow-hidden rounded-lg bg-black">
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
          <p className="rounded-lg border border-dashed border-line-strong px-5 py-8 text-center text-body text-fg-secondary">
            El video de esta clase todavía no está disponible.
          </p>
        )
      ) : null}

      {lesson.type === 'live_session' && (liveRoomEnabled || lesson.external_url) ? (
        <div className="rounded-lg border border-line bg-surface p-5">
          <p className="flex flex-wrap items-center gap-3 text-h4">
            Clase en vivo
            <LiveStatusBadge status={liveStatus(lesson.scheduled_at, new Date())} />
          </p>
          {lesson.scheduled_at ? (
            <p className="mt-1 text-body-sm text-fg-secondary">
              {academyDateTime.format(new Date(lesson.scheduled_at))}
            </p>
          ) : null}
          <div className="mt-3 flex flex-wrap gap-3">
            {liveRoomEnabled ? (
              <Link
                href={`/campus/cursos/${courseId}/lecciones/${lessonId}/aula` as Route}
                className="inline-flex min-h-10 items-center rounded-full bg-action px-4 text-label text-fg-on-action hover:bg-action-hover"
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
                    ? 'inline-flex min-h-10 items-center rounded-full px-4 text-label text-fg ring-1 ring-line-strong ring-inset hover:bg-raised'
                    : 'inline-flex min-h-10 items-center rounded-full bg-action px-4 text-label text-fg-on-action hover:bg-action-hover'
                }
              >
                {liveRoomEnabled ? 'Enlace alternativo' : 'Entrar a la clase'}
              </a>
            ) : null}
          </div>
        </div>
      ) : null}

      {paragraphs.length > 0 ? (
        <div className="flex flex-col gap-4 text-body-lg text-fg-secondary">
          {paragraphs.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </div>
      ) : null}

      {view.materials.length > 0 ? (
        <section aria-labelledby="materiales" className="flex flex-col gap-3">
          <h2 id="materiales" className="text-h3">
            Materiales
          </h2>
          <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
            {view.materials.map((material) => (
              <li
                key={material.id}
                className="flex items-center justify-between gap-4 px-5 py-3 text-body-sm"
              >
                <span>{material.title}</span>
                {material.href ? (
                  <a
                    href={material.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link hover:text-link-hover"
                  >
                    Abrir
                  </a>
                ) : (
                  <span className="text-fg-muted">No disponible</span>
                )}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        {view.completed ? (
          <p className="text-body text-status-success-fg">Completaste esta lección.</p>
        ) : (
          <form action={completeLessonAction}>
            <input type="hidden" name="courseId" value={courseId} />
            <input type="hidden" name="lessonId" value={lessonId} />
            <SubmitButton pendingLabel="Guardando…">Marcar como completada</SubmitButton>
          </form>
        )}
        {view.nextLessonId ? (
          <Link
            href={`/campus/cursos/${courseId}/lecciones/${view.nextLessonId}` as Route}
            className="text-label text-link hover:text-link-hover"
          >
            Siguiente lección →
          </Link>
        ) : null}
      </footer>
    </article>
  )
}
