import type { Metadata } from 'next'
import { requireRole } from '@/shared/auth/session'
import { CourseForm } from '@/modules/courses/components/course-form'

export const metadata: Metadata = { title: 'Nuevo curso' }

export default async function NewCoursePage() {
  await requireRole(['admin'], '/admin/cursos/nuevo')
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-h1-mobile sm:text-h1">Nuevo curso</h1>
      <CourseForm />
    </div>
  )
}
