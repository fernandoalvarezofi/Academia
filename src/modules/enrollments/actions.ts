'use server'

import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { assertRole, AuthorizationError } from '@/shared/auth/session'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import type { FormState } from '@/modules/auth/form-state'

const requestSchema = z.object({ programId: z.uuid(), slug: z.string().max(200) })
const cancelSchema = z.object({ requestId: z.uuid() })

function messageForRequestError(code: string | undefined, message: string | undefined): string {
  if (code === '23505') return 'Ya tenés una solicitud pendiente o una inscripción activa para este programa.'
  if (message?.includes('confirmed email')) return 'Confirmá tu correo antes de solicitar la inscripción.'
  if (code === 'P0002') return 'Este programa ya no está disponible para inscripción.'
  return 'No pudimos enviar la solicitud. Volvé a intentarlo.'
}

export async function requestProgramEnrollmentAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const parsed = requestSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { status: 'error', message: 'La solicitud no es válida.' }

  try {
    await assertRole(['student'])
  } catch (error) {
    if (error instanceof AuthorizationError) return { status: 'error', message: error.message }
    throw error
  }

  const supabase = await createSupabaseServerClient()
  const { error } = await supabase.rpc('request_enrollment', { p_program_id: parsed.data.programId })
  if (error) return { status: 'error', message: messageForRequestError(error.code, error.message) }

  revalidatePath(`/programas/${parsed.data.slug}`)
  revalidatePath('/campus/solicitudes')
  return { status: 'success', message: 'Enviamos tu solicitud. Te avisamos por correo cuando la academia la revise.' }
}

export async function cancelEnrollmentRequestAction(formData: FormData): Promise<void> {
  const parsed = cancelSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return

  await assertRole(['student'])
  const supabase = await createSupabaseServerClient()
  await supabase.rpc('cancel_enrollment_request', { p_request_id: parsed.data.requestId })
  revalidatePath('/campus/solicitudes')
}
