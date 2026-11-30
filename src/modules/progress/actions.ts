'use server'

import { revalidatePath } from 'next/cache'
import { after } from 'next/server'
import { redirect } from 'next/navigation'
import type { Route } from 'next'
import { z } from 'zod'
import { assertRole } from '@/shared/auth/session'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import { findOwnCertificate, notifyCertificateIssued } from '@/modules/certificates/notifications'

const schema = z.object({
  courseId: z.uuid(),
  lessonId: z.uuid(),
  nextLessonId: z.uuid().optional(),
})

export async function completeLessonAction(formData: FormData): Promise<void> {
  const parsed = schema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return
  const session = await assertRole(['student'])
  const before = await findOwnCertificate(parsed.data.courseId, session.profile.id)
  const supabase = await createSupabaseServerClient()
  const { error } = await supabase.rpc('record_lesson_progress', {
    p_lesson_id: parsed.data.lessonId,
    p_completed: true,
  })
  if (error) throw new Error('No se pudo registrar el avance.')
  if (!before) {
    const issued = await findOwnCertificate(parsed.data.courseId, session.profile.id)
    if (issued) after(() => notifyCertificateIssued(session.profile.email, issued))
  }
  revalidatePath('/campus/certificados')
  revalidatePath(`/campus/cursos/${parsed.data.courseId}`)
  revalidatePath(`/campus/cursos/${parsed.data.courseId}/lecciones/${parsed.data.lessonId}`)
  revalidatePath('/campus')
  if (parsed.data.nextLessonId) {
    redirect(
      `/campus/cursos/${parsed.data.courseId}/lecciones/${parsed.data.nextLessonId}` as Route,
    )
  }
}
