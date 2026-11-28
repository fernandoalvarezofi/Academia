import 'server-only'
import { cache } from 'react'
import { redirect } from 'next/navigation'
import type { Route } from 'next'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import type { Enums } from '@/shared/supabase/database.types'

export type UserRole = Enums<'user_role'>

export type SessionProfile = {
  id: string
  email: string
  fullName: string
  role: UserRole
  isActive: boolean
}

export type Session = {
  profile: SessionProfile
  aal: 'aal1' | 'aal2'
  hasVerifiedFactor: boolean
  needsPrivacyAcceptance: boolean
}

const ROLES_REQUIRING_AAL2: readonly UserRole[] = ['admin', 'teacher']

export const getSession = cache(async (): Promise<Session | null> => {
  const supabase = await createSupabaseServerClient()

  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims()
  const userId = claimsData?.claims?.sub
  if (claimsError || !userId) return null

  const { data: profile } = await supabase
    .from('profiles')
    .select('id, email, full_name, role, is_active, privacy_accepted_at')
    .eq('id', userId)
    .maybeSingle()
  if (!profile) return null

  const { data: aalData } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel()
  const { data: factors } = await supabase.auth.mfa.listFactors()

  return {
    profile: {
      id: profile.id,
      email: profile.email,
      fullName: profile.full_name,
      role: profile.role,
      isActive: profile.is_active,
    },
    aal: aalData?.currentLevel === 'aal2' ? 'aal2' : 'aal1',
    hasVerifiedFactor: (factors?.totp ?? []).some((factor) => factor.status === 'verified'),
    needsPrivacyAcceptance: profile.privacy_accepted_at === null && profile.role === 'student',
  }
})

export function requiresSecondFactor(role: UserRole): boolean {
  return ROLES_REQUIRING_AAL2.includes(role)
}

export function safeNextPath(value: unknown, fallback: Route): Route {
  if (typeof value !== 'string' || !value.startsWith('/') || value.startsWith('//')) return fallback
  if (value.includes('\\') || /[\r\n]/.test(value)) return fallback
  return value as Route
}

export function homePathFor(role: UserRole): Route {
  return role === 'student' ? '/campus' : '/admin'
}

export function withNext(
  path: '/ingresar' | '/verificar-2fa' | '/configurar-2fa' | '/aceptar-privacidad',
  next: string,
): Route {
  return `${path}?next=${encodeURIComponent(next)}` as Route
}

export async function requireSession(nextPath: string): Promise<Session> {
  const session = await getSession()
  if (!session) redirect(withNext('/ingresar', nextPath))
  if (!session.profile.isActive) redirect('/cuenta-inactiva' as Route)
  if (session.needsPrivacyAcceptance) redirect(withNext('/aceptar-privacidad', nextPath))

  if (requiresSecondFactor(session.profile.role) && session.aal !== 'aal2') {
    redirect(withNext(session.hasVerifiedFactor ? '/verificar-2fa' : '/configurar-2fa', nextPath))
  }
  return session
}

export async function requireRole(roles: readonly UserRole[], nextPath: string): Promise<Session> {
  const session = await requireSession(nextPath)
  if (!roles.includes(session.profile.role)) redirect(homePathFor(session.profile.role))
  return session
}

export class AuthorizationError extends Error {
  constructor(message = 'No tenés permiso para realizar esta acción.') {
    super(message)
    this.name = 'AuthorizationError'
  }
}

export async function assertRole(roles: readonly UserRole[]): Promise<Session> {
  const session = await getSession()
  if (!session || !session.profile.isActive || !roles.includes(session.profile.role)) {
    throw new AuthorizationError()
  }
  if (requiresSecondFactor(session.profile.role) && session.aal !== 'aal2') {
    throw new AuthorizationError('Necesitás verificar tu segundo factor de autenticación.')
  }
  return session
}
