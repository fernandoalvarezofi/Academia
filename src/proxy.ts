import { NextResponse, type NextRequest } from 'next/server'
import { refreshSession } from '@/shared/supabase/proxy-session'

const PROTECTED_PREFIXES = ['/campus', '/admin'] as const

function isProtectedPath(pathname: string): boolean {
  return PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  )
}

// Solo optimiza la experiencia: la autorización real (rol, perfil activo y AAL2) se verifica en
// shared/auth desde cada layout, página, acción y route handler, y en RLS.
export async function proxy(request: NextRequest) {
  const { response, hasVerifiedUser } = await refreshSession(request)

  if (hasVerifiedUser || !isProtectedPath(request.nextUrl.pathname)) return response

  const loginUrl = request.nextUrl.clone()
  loginUrl.pathname = '/ingresar'
  loginUrl.search = ''
  loginUrl.searchParams.set('next', `${request.nextUrl.pathname}${request.nextUrl.search}`)

  const redirect = NextResponse.redirect(loginUrl)
  response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie))
  redirect.headers.set('Cache-Control', 'private, no-store')
  return redirect
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico)$).*)',
  ],
}
