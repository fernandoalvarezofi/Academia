'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import type { Route } from 'next'
import { after } from 'next/server'
import { z } from 'zod'
import { assertRole, AuthorizationError } from '@/shared/auth/session'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import type { FormState } from '@/modules/auth/form-state'
import { notifyNewMessage } from './notifications'

export async function startCourseThreadAction(formData: FormData): Promise<void> {
  const courseId = z.uuid().parse(formData.get('courseId'))
  await assertRole(['student'])
  const supabase = await createSupabaseServerClient()
  const { data, error } = await supabase.rpc('start_course_thread', { p_course_id: courseId })
  if (error || !data) throw new Error('No se pudo abrir la conversación.')
  redirect(`/campus/mensajes/${data}` as Route)
}

const messageSchema = z.object({
  threadId: z.uuid(),
  body: z.string().trim().min(1, { error: 'Escribí un mensaje.' }).max(5000, { error: 'El mensaje supera los 5000 caracteres.' }),
})

export async function postMessageAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const parsed = messageSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { status: 'error', fieldErrors: { body: parsed.error.issues[0]?.message } }

  let authorId: string
  try {
    authorId = (await assertRole(['student', 'teacher', 'admin'])).profile.id
  } catch (error) {
    if (error instanceof AuthorizationError) return { status: 'error', message: error.message }
    throw error
  }

  const supabase = await createSupabaseServerClient()
  const { error } = await supabase.rpc('post_message', { p_thread_id: parsed.data.threadId, p_body: parsed.data.body })
  if (error) {
    return {
      status: 'error',
      message:
        error.message === 'rate limited'
          ? 'Enviaste muchos mensajes en poco tiempo. Esperá un rato y volvé a intentar.'
          : 'No se pudo enviar el mensaje.',
    }
  }

  after(() => notifyNewMessage(parsed.data.threadId, authorId))
  revalidatePath('/campus/mensajes', 'layout')
  revalidatePath('/admin/mensajes', 'layout')
  return { status: 'success', message: 'Mensaje enviado.' }
}
