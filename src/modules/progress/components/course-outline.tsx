import Link from 'next/link'
import type { Route } from 'next'
import { Circle, CircleCheck, CirclePlay, FileText, Radio } from 'lucide-react'
import type { CourseView, OutlineLessonItem } from '../lessons'

const typeIcons = { video: CirclePlay, live_session: Radio, resource: FileText } as const
const typeLabels = { video: 'Video', live_session: 'Clase en vivo', resource: 'Lectura' } as const

export function formatDuration(seconds: number | null): string | null {
  if (!seconds) return null
  const minutes = Math.max(1, Math.round(seconds / 60))
  return minutes >= 60 ? `${Math.floor(minutes / 60)} h ${minutes % 60} min` : `${minutes} min`
}

function LessonRow({
  lesson,
  href,
  current,
}: {
  lesson: OutlineLessonItem
  href: Route
  current: boolean
}) {
  const TypeIcon = typeIcons[lesson.type]
  const duration = formatDuration(lesson.durationSeconds)
  return (
    <li>
      <Link
        href={href}
        aria-current={current ? 'page' : undefined}
        className={`flex items-start gap-3 px-4 py-3 text-body-sm transition-colors duration-120 ease-standard ${
          current ? 'bg-raised ring-1 ring-line-strong ring-inset' : 'hover:bg-raised'
        }`}
      >
        {lesson.completed ? (
          <CircleCheck
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0 text-status-success-fg"
          />
        ) : (
          <Circle
            aria-hidden="true"
            className={`mt-0.5 size-4 shrink-0 ${current ? 'text-fg-accent' : 'text-fg-muted'}`}
          />
        )}
        <span className="flex min-w-0 flex-1 flex-col">
          <span className={current ? 'text-fg' : 'text-fg-secondary'}>{lesson.title}</span>
          <span className="mt-0.5 flex items-center gap-1.5 text-caption text-fg-muted">
            <TypeIcon aria-hidden="true" className="size-3.5" />
            {typeLabels[lesson.type]}
            {duration ? ` · ${duration}` : ''}
            <span className="sr-only">{lesson.completed ? ', completada' : ', pendiente'}</span>
          </span>
        </span>
      </Link>
    </li>
  )
}

export function CourseOutline({
  course,
  currentLessonId,
}: {
  course: CourseView
  currentLessonId?: string
}) {
  return (
    <ol className="flex flex-col gap-3">
      {course.modules.map((module, index) => {
        const done = module.lessons.filter((lesson) => lesson.completed).length
        return (
          <li key={module.id} className="overflow-hidden rounded-lg border border-line bg-surface">
            <div className="flex items-baseline justify-between gap-3 border-b border-line px-4 py-3">
              <h3 className="text-label text-fg">
                <span className="font-mono text-fg-muted">
                  {String(index + 1).padStart(2, '0')}
                </span>{' '}
                {module.title}
              </h3>
              <span className="shrink-0 text-caption text-fg-muted">
                {done}/{module.lessons.length}
              </span>
            </div>
            <ul className="divide-y divide-line">
              {module.lessons.map((lesson) => (
                <LessonRow
                  key={lesson.id}
                  lesson={lesson}
                  current={lesson.id === currentLessonId}
                  href={`/campus/cursos/${course.id}/lecciones/${lesson.id}` as Route}
                />
              ))}
            </ul>
          </li>
        )
      })}
    </ol>
  )
}

export function CourseProgressBar({
  course,
  tone = 'default',
}: {
  course: CourseView
  tone?: 'default' | 'dark'
}) {
  return (
    <div className="flex flex-col gap-2">
      <div
        className={`h-2 overflow-hidden rounded-full ${tone === 'dark' ? 'bg-white/15' : 'bg-subtle'}`}
        role="progressbar"
        aria-label={`Avance en ${course.title}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={course.percent}
      >
        <div className="h-full rounded-full bg-action" style={{ width: `${course.percent}%` }} />
      </div>
      <p className={`text-caption ${tone === 'dark' ? 'text-brand-100' : 'text-fg-muted'}`}>
        {course.completedLessons} de {course.totalLessons} lecciones completadas · {course.percent}{' '}
        %
      </p>
    </div>
  )
}
