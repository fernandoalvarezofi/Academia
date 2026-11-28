import { NextResponse, type NextRequest } from 'next/server'
import type { EmailOtpType } from '@supabase/supabase-js'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import { safeNextPath } from '@/shared/auth/session'

const OTP_TYPES: readonly EmailOtpType[] = ['signup', 'recovery', 'invite', 'magiclink', 'email', 'email_change']

function isOtpType(value: string | null): value is EmailOtpType {
  return value !== null && (OTP_TYPES as readonly string[]).includes(value)
}

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams
  const next = safeNextPath(params.get('next'), '/campus')
  const code = params.get('code')
  const tokenHash = params.get('token_hash')
  const type = params.get('type')

  const supabase = await createSupabaseServerClient()
  let verified = false

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    verified = !error
  } else if (tokenHash && isOtpType(type)) {
    const { error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash })
    verified = !error
  }

  const target = new URL(verified ? next : '/ingresar?error=enlace', request.url)
  const response = NextResponse.redirect(target)
  response.headers.set('Cache-Control', 'private, no-store')
  return response
}
