import type { Metadata, Route } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { z } from 'zod'
import { requireRole } from '@/shared/auth/session'
import { EmptyState } from '@/shared/ui/empty-state'
import { getCourseGrading, getManualGradeSheet } from '@/modules/grading/services'
import { saveManualGradesAction } from '@/modules/grading/actions'
import { percentToGrade } from '@/modules/grading/format'
import { ManualGradeSheet } from '@/modules/grading/components/manual-grade-sheet'

export const metadata: Metadata = { title: 'Cargar notas' }

type Props = { params: Promise<{ id: string; componentId: string }> }

export default async function ManualGradesPage({ params }: Props) {
  const { id, componentId } = await params
  await requireRole(['admin', 'teacher'], `/admin/cursos/${id}/notas/${componentId}`)
  if (!z.uuid().safeParse(id).success || !z.uuid().safeParse(componentId).success) notFound()
  const [grading, sheet] = await Promise.all([
    getCourseGrading(id),
    getManualGradeSheet(id, componentId),
  ])
  if (!grading?.scheme || !sheet) notFound()
  const scheme = grading.scheme

  return (
    <div className="flex flex-col gap-6">
      <header>
        <Link
          href={`/admin/cursos/${id}/notas` as Route}
          className="text-body-sm text-link hover:text-link-hover"
        >
          ← Calificaciones de {grading.courseTitle}
        </Link>
        <h1 className="mt-2 text-h1-mobile sm:text-h1">{sheet.component.title}</h1>
        <p className="mt-1 text-body-sm text-fg-secondary">
          {sheet.component.published_at
            ? 'Publicada: los alumnos ven su nota y la devolución apenas guardás.'
            : 'Sin publicar: los alumnos todavía no ven estas notas. Publicalas desde Calificaciones.'}
        </p>
      </header>
      {sheet.students.length === 0 ? (
        <EmptyState
          title="No hay alumnos con inscripción activa"
          description="Cuando haya alumnos inscriptos, vas a poder cargar sus notas acá."
        />
      ) : (
        <ManualGradeSheet
          action={saveManualGradesAction}
          courseId={id}
          componentId={componentId}
          scaleMin={scheme.scaleMin}
          scaleMax={scheme.scaleMax}
          decimals={scheme.decimals}
          students={sheet.students.map((student) => ({
            studentId: student.studentId,
            fullName: student.fullName,
            email: student.email,
            grade: percentToGrade(student.percent, scheme),
            feedback: student.feedback,
            closed: student.closed,
          }))}
        />
      )}
    </div>
  )
}
