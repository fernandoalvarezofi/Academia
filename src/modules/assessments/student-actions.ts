'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import type { Route } from 'next'
import { after } from 'next/server'
import { z } from 'zod'
import { assertRole } from '@/shared/auth/session'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import { findOwnCertificate, notifyCertificateIssued } from '@/modules/certificates/notifications'

const quizIds = z.object({ courseId: z.uuid(), quizId: z.uuid() })

function quizPath(courseId: string, quizId: string) {
  return `/campus/cursos/${courseId}/evaluaciones/${quizId}`
}

export async function startQuizAttemptAction(formData: FormData): Promise<void> {
  const { courseId, quizId } = quizIds.parse(Object.fromEntries(formData))
  await assertRole(['student'])
  const supabase = await createSupabaseServerClient()
  const { data, error } = await supabase.rpc('start_quiz_attempt', { p_quiz_id: quizId })
  if (error || !data) redirect(`${quizPath(courseId, quizId)}?aviso=sin-intentos` as Route)
  redirect(`${quizPath(courseId, quizId)}/intentos/${data}` as Route)
}

const answerSchema = z.object({ attemptId: z.uuid(), questionId: z.uuid(), optionId: z.uuid() })

export async function saveAnswerAction(input: z.infer<typeof answerSchema>): Promise<{ ok: boolean }> {
  const parsed = answerSchema.safeParse(input)
  if (!parsed.success) return { ok: false }
  await assertRole(['student'])
  const supabase = await createSupabaseServerClient()
  const { error } = await supabase.rpc('save_attempt_answer', {
    p_attempt_id: parsed.data.attemptId,
    p_question_id: parsed.data.questionId,
    p_option_id: parsed.data.optionId,
  })
  return { ok: !error }
}

export async function submitQuizAttemptAction(formData: FormData): Promise<void> {
  const { courseId, quizId } = quizIds.parse(Object.fromEntries(formData))
  const attemptId = z.uuid().parse(formData.get('attemptId'))
  const session = await assertRole(['student'])
  const before = await findOwnCertificate(courseId, session.profile.id)
  const supabase = await createSupabaseServerClient()
  const { error } = await supabase.rpc('submit_quiz_attempt', { p_attempt_id: attemptId })
  if (error) throw new Error('No se pudo entregar la evaluación. Volvé a intentarlo.')
  if (!before) {
    const issued = await findOwnCertificate(courseId, session.profile.id)
    if (issued) after(() => notifyCertificateIssued(session.profile.email, issued))
  }
  revalidatePath(quizPath(courseId, quizId))
  revalidatePath(`/campus/cursos/${courseId}`)
  revalidatePath('/campus')
  revalidatePath('/campus/certificados')
  redirect(`${quizPath(courseId, quizId)}/intentos/${attemptId}` as Route)
}
