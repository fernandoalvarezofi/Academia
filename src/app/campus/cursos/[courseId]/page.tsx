import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { notFound } from 'next/navigation'
import { z } from 'zod'
import { requireRole } from '@/shared/auth/session'
import { getCourseView } from '@/modules/progress/lessons'
import { EmptyState } from '@/shared/ui/empty-state'

export const metadata: Metadata = { title: 'Curso' }

type Props = { params: Promise<{ courseId: string }> }

export default async function CampusCoursePage({ params }: Props) {
  const { courseId } = await params
  const session = await requireRole(['student'], `/campus/cursos/${courseId}`)
  if (!z.uuid().safeParse(courseId).success) notFound()
  const course = await getCourseView(courseId, session.profile.id)
  if (!course) notFound()

  return (
    <div className="flex flex-col gap-6">
      <header>
        <Link href="/campus" className="text-body-sm text-link hover:text-link-hover">← Mi panel</Link>
        <h1 className="mt-2 text-h1-mobile sm:text-h1">{course.title}</h1>
      </header>
      {course.modules.length === 0 ? (
        <EmptyState title="El contenido se está preparando" description="Cuando el docente publique las lecciones, las vas a ver acá." />
      ) : (
        course.modules.map((module, index) => (
          <section key={module.id} aria-label={module.title} className="rounded-lg border border-line bg-surface">
            <h2 className="border-b border-line px-5 py-3 text-h4">{index + 1}. {module.title}</h2>
            <ul className="divide-y divide-line">
              {module.lessons.map((lesson) => (
                <li key={lesson.id}>
                  <Link
                    href={`/campus/cursos/${course.id}/lecciones/${lesson.id}` as Route}
                    className="flex items-center justify-between gap-4 px-5 py-3 text-body hover:bg-raised"
                  >
                    <span className="text-fg">{lesson.title}</span>
                    <span className={`text-caption ${lesson.completed ? 'text-status-success-fg' : 'text-fg-muted'}`}>
                      {lesson.completed ? 'Completada' : 'Pendiente'}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  )
}
