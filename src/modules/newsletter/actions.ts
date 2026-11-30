'use server'

import { z } from 'zod'
import { privacyPolicy } from '@/modules/legal/documents'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import type { FormState } from '@/modules/auth/form-state'

const subscriptionSchema = z.object({
  email: z.email('Ingresá un correo válido.').max(254, 'El correo es demasiado largo.'),
  privacy: z.literal('on', 'Necesitamos que aceptes la política de privacidad.'),
  website: z.string().max(0).optional(),
})

const successState: FormState = {
  status: 'success',
  message: '¡Gracias por suscribirte! Te vamos a escribir con las novedades de la academia.',
}

function messageForSubscriptionError(code: string | undefined): string {
  if (code === '22023') return 'Revisá el correo ingresado.'
  if (code === '54000')
    return 'Estamos recibiendo muchas suscripciones. Probá de nuevo en un minuto.'
  return 'No pudimos registrar tu suscripción. Volvé a intentarlo.'
}

export async function subscribeNewsletterAction(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = subscriptionSchema.safeParse({
    email: formData.get('email'),
    privacy: formData.get('privacy') ?? undefined,
    website: formData.get('website') ?? undefined,
  })
  if (!parsed.success) {
    const issue = parsed.error.issues[0]
    if (issue?.path[0] === 'website') return successState
    return { status: 'error', message: issue?.message ?? 'Revisá los datos ingresados.' }
  }

  const supabase = await createSupabaseServerClient()
  const { error } = await supabase.rpc('subscribe_newsletter', {
    p_email: parsed.data.email.trim().toLowerCase(),
    p_privacy_version: privacyPolicy.updatedAt,
  })
  if (error) return { status: 'error', message: messageForSubscriptionError(error.code) }

  return successState
}
