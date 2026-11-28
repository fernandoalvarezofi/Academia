'use server'

import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { assertRole } from '@/shared/auth/session'
import { createSupabaseServerClient } from '@/shared/supabase/server'

const schema = z.object({ courseId: z.uuid(), lessonId: z.uuid() })

export async function completeLessonAction(formData: FormData): Promise<void> {
  const parsed = schema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return
  await assertRole(['student'])
  const supabase = await createSupabaseServerClient()
  await supabase.rpc('record_lesson_progress', { p_lesson_id: parsed.data.lessonId, p_completed: true })
  revalidatePath(`/campus/cursos/${parsed.data.courseId}`)
  revalidatePath(`/campus/cursos/${parsed.data.courseId}/lecciones/${parsed.data.lessonId}`)
  revalidatePath('/campus')
}
