'use server'

import { redirect } from 'next/navigation'
import type { Route } from 'next'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import { getServerEnv } from '@/shared/config/server-env'
import { getSiteUrl } from '@/shared/config/site-url'
import { homePathFor, safeNextPath, withNext } from '@/shared/auth/session'
import {
  recoverSchema,
  resetPasswordSchema,
  signInSchema,
  signUpSchema,
  totpCodeSchema,
} from './schemas'
import { invalidFormState, type FormState, type TotpEnrollmentState } from './form-state'

const GENERIC_EMAIL_SENT =
  'Si el correo corresponde a una cuenta, en unos minutos vas a recibir un mensaje con los pasos a seguir.'

function confirmUrl(next: string): string {
  const url = new URL('/auth/confirm', getSiteUrl())
  url.searchParams.set('next', next)
  return url.toString()
}

async function currentProfileRole(userId: string) {
  const supabase = await createSupabaseServerClient()
  const { data } = await supabase
    .from('profiles')
    .select('role, is_active')
    .eq('id', userId)
    .maybeSingle()
  return data
}

export async function signInAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const parsed = signInSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return invalidFormState(parsed.error)

  const supabase = await createSupabaseServerClient()
  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  })

  if (error || !data.user) {
    if (error?.code === 'email_not_confirmed') {
      return { status: 'error', message: 'Confirmá tu correo con el enlace que te enviamos antes de ingresar.' }
    }
    return { status: 'error', message: 'El correo o la contraseña no son correctos.' }
  }

  const profile = await currentProfileRole(data.user.id)
  if (!profile?.is_active) {
    await supabase.auth.signOut()
    return { status: 'error', message: 'Tu cuenta está desactivada. Comunicate con la administración.' }
  }

  const next = safeNextPath(parsed.data.next, homePathFor(profile.role))
  const { data: factors } = await supabase.auth.mfa.listFactors()
  const hasVerifiedFactor = (factors?.totp ?? []).some((factor) => factor.status === 'verified')

  if (hasVerifiedFactor) redirect(withNext('/verificar-2fa', next))
  if (profile.role !== 'student') redirect(withNext('/configurar-2fa', next))
  redirect(next)
}

export async function signOutAction(): Promise<void> {
  const supabase = await createSupabaseServerClient()
  await supabase.auth.signOut()
  redirect('/')
}

export async function requestPasswordResetAction(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = recoverSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return invalidFormState(parsed.error)

  const supabase = await createSupabaseServerClient()
  const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: confirmUrl('/restablecer'),
  })
  if (error?.status === 429) {
    return { status: 'error', message: 'Hiciste demasiados intentos. Esperá unos minutos y volvé a probar.' }
  }
  return { status: 'success', message: GENERIC_EMAIL_SENT }
}

export async function resetPasswordAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const parsed = resetPasswordSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return invalidFormState(parsed.error)

  const supabase = await createSupabaseServerClient()
  const { data: claims } = await supabase.auth.getClaims()
  const userId = claims?.claims?.sub
  if (!userId) {
    return { status: 'error', message: 'El enlace venció. Pedí uno nuevo desde "Olvidé mi contraseña".' }
  }

  const { error } = await supabase.auth.updateUser({ password: parsed.data.password })
  if (error) {
    return {
      status: 'error',
      message:
        error.code === 'same_password'
          ? 'Elegí una contraseña distinta de la anterior.'
          : 'No pudimos actualizar la contraseña. Volvé a intentarlo.',
    }
  }

  const profile = await currentProfileRole(userId)
  redirect(profile ? homePathFor(profile.role) : withNext('/ingresar', '/'))
}

export async function signUpAction(_previous: FormState, formData: FormData): Promise<FormState> {
  if (!getServerEnv().REGISTRATION_ENABLED) {
    return { status: 'error', message: 'El registro de cuentas no está habilitado por el momento.' }
  }

  const parsed = signUpSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return invalidFormState(parsed.error)

  const supabase = await createSupabaseServerClient()
  const { error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      emailRedirectTo: confirmUrl('/campus'),
      data: { full_name: parsed.data.fullName, privacy_accepted: 'true' },
    },
  })

  if (error?.status === 429) {
    return { status: 'error', message: 'Hiciste demasiados intentos. Esperá unos minutos y volvé a probar.' }
  }
  if (error?.code === 'weak_password') {
    return { status: 'error', fieldErrors: { password: 'Elegí una contraseña más segura.' } }
  }
  return { status: 'success', message: GENERIC_EMAIL_SENT }
}

export async function startTotpEnrollmentAction(): Promise<TotpEnrollmentState> {
  const supabase = await createSupabaseServerClient()
  const { data: claims } = await supabase.auth.getClaims()
  if (!claims?.claims?.sub) return { status: 'error', message: 'Tu sesión venció. Volvé a ingresar.' }

  const { data: factors } = await supabase.auth.mfa.listFactors()
  for (const factor of factors?.all ?? []) {
    if (factor.factor_type === 'totp' && factor.status !== 'verified') {
      await supabase.auth.mfa.unenroll({ factorId: factor.id })
    }
  }

  const { data, error } = await supabase.auth.mfa.enroll({
    factorType: 'totp',
    friendlyName: `Autenticador ${new Date().toISOString().slice(0, 10)}`,
  })
  if (error || !data) {
    return { status: 'error', message: 'No pudimos iniciar la configuración. Volvé a intentarlo.' }
  }

  return { status: 'success', factorId: data.id, qrCode: data.totp.qr_code, secret: data.totp.secret }
}

export async function verifyTotpAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const parsed = totpCodeSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return invalidFormState(parsed.error)

  const supabase = await createSupabaseServerClient()
  const { data: claims } = await supabase.auth.getClaims()
  const userId = claims?.claims?.sub
  if (!userId) return { status: 'error', message: 'Tu sesión venció. Volvé a ingresar.' }

  let factorId = parsed.data.factorId
  if (!factorId) {
    const { data: factors } = await supabase.auth.mfa.listFactors()
    factorId = (factors?.totp ?? []).find((factor) => factor.status === 'verified')?.id
  }
  if (!factorId) return { status: 'error', message: 'No encontramos un autenticador configurado.' }

  const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId, code: parsed.data.code })
  if (error) {
    return {
      status: 'error',
      fieldErrors: { code: 'El código no es correcto o ya venció. Probá con el siguiente.' },
    }
  }

  const profile = await currentProfileRole(userId)
  redirect(safeNextPath(parsed.data.next, profile ? homePathFor(profile.role) : '/'))
}

export async function signInWithGoogleAction(formData: FormData): Promise<void> {
  if (!getServerEnv().GOOGLE_AUTH_ENABLED) redirect(withNext('/ingresar', '/'))

  const next = safeNextPath(formData.get('next'), '/campus')
  const supabase = await createSupabaseServerClient()
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: confirmUrl(next) },
  })
  if (error || !data.url) redirect(withNext('/ingresar', next))
  redirect(data.url as Route)
}

export async function acceptPrivacyAction(formData: FormData): Promise<void> {
  if (formData.get('privacy') !== 'on') return

  const supabase = await createSupabaseServerClient()
  const { error } = await supabase.rpc('accept_privacy_policy')
  if (error) redirect(withNext('/aceptar-privacidad', '/campus'))
  redirect(safeNextPath(formData.get('next'), '/campus'))
}
