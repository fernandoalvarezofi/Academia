'use client'

import { useActionState, useState } from 'react'
import { FormMessage } from '@/shared/ui/form-message'
import { SubmitButton } from '@/shared/ui/submit-button'
import { initialFormState, type FormState } from '@/modules/auth/form-state'
import { formatGrade } from '../format'

type SheetStudent = {
  studentId: string
  fullName: string
  email: string
  grade: number | null
  feedback: string | null
  closed: boolean
}

type ManualGradeSheetProps = {
  action: (previous: FormState, formData: FormData) => Promise<FormState>
  courseId: string
  componentId: string
  scaleMin: number
  scaleMax: number
  decimals: number
  students: SheetStudent[]
}

type RowValues = { grade: string; feedback: string }

const input =
  'min-h-10 rounded-md border border-line-control bg-surface px-3 text-body-sm text-fg focus-visible:border-focus focus-visible:outline-none'

export function ManualGradeSheet({
  action,
  courseId,
  componentId,
  scaleMin,
  scaleMax,
  decimals,
  students,
}: ManualGradeSheetProps) {
  const [values, setValues] = useState<Record<string, RowValues>>(() =>
    Object.fromEntries(
      students.map((student) => [
        student.studentId,
        {
          grade: student.grade === null ? '' : formatGrade(student.grade, decimals),
          feedback: student.feedback ?? '',
        },
      ]),
    ),
  )
  const [changed, setChanged] = useState<ReadonlySet<string>>(new Set())
  const [state, formAction] = useActionState(async (previous: FormState, formData: FormData) => {
    const result = await action(previous, formData)
    if (result.status === 'success') setChanged(new Set())
    return result
  }, initialFormState)

  const update = (studentId: string, field: keyof RowValues, value: string) => {
    setValues((current) => ({
      ...current,
      [studentId]: { ...(current[studentId] ?? { grade: '', feedback: '' }), [field]: value },
    }))
    setChanged((current) => (current.has(studentId) ? current : new Set(current).add(studentId)))
  }

  return (
    <form action={formAction} className="flex flex-col gap-4" noValidate>
      <input type="hidden" name="courseId" value={courseId} />
      <input type="hidden" name="componentId" value={componentId} />
      <input type="hidden" name="scaleMin" value={scaleMin} />
      <input type="hidden" name="scaleMax" value={scaleMax} />
      <FormMessage status={state.status} message={state.message} />
      <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
        {students.map((student) => {
          const error =
            state.status === 'error' ? state.fieldErrors?.[`grade_${student.studentId}`] : undefined
          const row = values[student.studentId] ?? { grade: '', feedback: '' }
          return (
            <li
              key={student.studentId}
              className="grid gap-3 px-5 py-4 md:grid-cols-[1fr_8rem_2fr] md:items-start"
            >
              <input type="hidden" name="studentId" value={student.studentId} />
              <input
                type="hidden"
                name={`changed_${student.studentId}`}
                value={changed.has(student.studentId) ? '1' : '0'}
              />
              <div>
                <p className="text-body text-fg">{student.fullName}</p>
                <p className="text-caption text-fg-muted">{student.email}</p>
                {student.closed ? (
                  <p className="mt-1 text-caption text-status-success-fg">
                    Aprobado en acta cerrada
                  </p>
                ) : null}
              </div>
              <div className="flex flex-col gap-1">
                <label
                  htmlFor={`grade-${student.studentId}`}
                  className="text-caption text-fg-muted"
                >
                  Nota ({formatGrade(scaleMin)} a {formatGrade(scaleMax)})
                </label>
                <input
                  id={`grade-${student.studentId}`}
                  name={`grade_${student.studentId}`}
                  inputMode="decimal"
                  disabled={student.closed}
                  value={row.grade}
                  onChange={(event) => update(student.studentId, 'grade', event.target.value)}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? `grade-error-${student.studentId}` : undefined}
                  className={`${input} w-full`}
                />
                {error ? (
                  <p
                    id={`grade-error-${student.studentId}`}
                    className="text-caption text-status-danger-fg"
                  >
                    {error}
                  </p>
                ) : null}
              </div>
              <div className="flex flex-col gap-1">
                <label
                  htmlFor={`feedback-${student.studentId}`}
                  className="text-caption text-fg-muted"
                >
                  Devolución para el alumno
                </label>
                <textarea
                  id={`feedback-${student.studentId}`}
                  name={`feedback_${student.studentId}`}
                  rows={2}
                  maxLength={2000}
                  disabled={student.closed}
                  value={row.feedback}
                  onChange={(event) => update(student.studentId, 'feedback', event.target.value)}
                  className={`${input} w-full py-2`}
                />
              </div>
            </li>
          )
        })}
      </ul>
      <p className="text-body-sm text-fg-muted">
        Se guardan solo las filas que modificaste. Dejá la nota vacía para borrarla.
      </p>
      <SubmitButton pendingLabel="Guardando notas…" className="self-start">
        Guardar notas{changed.size > 0 ? ` (${changed.size})` : ''}
      </SubmitButton>
    </form>
  )
}
