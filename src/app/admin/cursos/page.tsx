import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { requireRole } from '@/shared/auth/session'
import { listManageableCourses } from '@/modules/courses/admin'
import { EmptyState } from '@/shared/ui/empty-state'

export const metadata: Metadata = { title: 'Cursos' }

export default async function AdminCoursesPage() {
  const session = await requireRole(['admin', 'teacher'], '/admin/cursos')
  const courses = await listManageableCourses()
  const isAdmin = session.profile.role === 'admin'

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-overline uppercase text-fg-muted">Administración</p>
          <h1 className="mt-2 text-h1-mobile sm:text-h1">Cursos</h1>
        </div>
        {isAdmin ? (
          <Link href="/admin/cursos/nuevo" className="inline-flex min-h-10 items-center rounded-full bg-action px-4 text-label text-fg-on-action hover:bg-action-hover">Nuevo curso</Link>
        ) : null}
      </header>
      {courses.length === 0 ? (
        <EmptyState
          title={isAdmin ? 'Todavía no hay cursos' : 'No tenés cursos asignados'}
          description={isAdmin ? 'Creá un curso, sumale módulos y lecciones, y asignale docentes.' : 'Cuando la administración te asigne un curso, lo vas a poder editar desde acá.'}
        />
      ) : (
        <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
          {courses.map((course) => (
            <li key={course.id}>
              <Link href={`/admin/cursos/${course.id}` as Route} className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-raised">
                <span className="text-body text-fg">{course.title}</span>
                <span className="text-caption text-fg-muted">{course.status === 'published' ? 'Publicado' : 'Borrador'}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
