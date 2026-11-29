import 'server-only'
import { getServerEnv } from '@/shared/config/server-env'
import type { Session } from '@/shared/auth/session'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import { roomNameForLesson, signRoomToken } from './token'

const TOKEN_TTL_SECONDS = 4 * 60 * 60

export type LiveRoom = {
  lessonTitle: string
  courseTitle: string
  scheduledAt: string | null
  embedUrl: string
  moderator: boolean
}

export function isLiveRoomEnabled(): boolean {
  const env = getServerEnv()
  return Boolean(env.LIVE_ROOM_DOMAIN && env.LIVE_ROOM_APP_ID && env.LIVE_ROOM_APP_SECRET)
}

export async function getLiveRoom(
  courseId: string,
  lessonId: string,
  session: Session,
): Promise<LiveRoom | null> {
  const { LIVE_ROOM_DOMAIN, LIVE_ROOM_APP_ID, LIVE_ROOM_APP_SECRET } = getServerEnv()
  if (!LIVE_ROOM_DOMAIN || !LIVE_ROOM_APP_ID || !LIVE_ROOM_APP_SECRET) return null

  const supabase = await createSupabaseServerClient()
  const [{ data: lesson, error }, { data: course }] = await Promise.all([
    supabase
      .from('lessons')
      .select('id, title, scheduled_at')
      .eq('id', lessonId)
      .eq('course_id', courseId)
      .eq('type', 'live_session')
      .maybeSingle(),
    supabase.from('courses').select('title').eq('id', courseId).maybeSingle(),
  ])
  if (error) throw new Error('No se pudo cargar la clase en vivo.')
  if (!lesson) return null

  const moderator = session.profile.role !== 'student'
  const room = roomNameForLesson(lesson.id)
  const token = signRoomToken({
    appId: LIVE_ROOM_APP_ID,
    secret: LIVE_ROOM_APP_SECRET,
    domain: LIVE_ROOM_DOMAIN,
    room,
    user: { id: session.profile.id, name: session.profile.fullName },
    moderator,
    issuedAt: Math.floor(Date.now() / 1000),
    ttlSeconds: TOKEN_TTL_SECONDS,
  })

  const embedUrl = new URL(`https://${LIVE_ROOM_DOMAIN}/${room}`)
  embedUrl.searchParams.set('jwt', token)
  embedUrl.hash = [
    'config.prejoinConfig.enabled=true',
    'config.disableDeepLinking=true',
    `config.subject=${encodeURIComponent(JSON.stringify(lesson.title))}`,
  ].join('&')

  return {
    lessonTitle: lesson.title,
    courseTitle: course?.title ?? '',
    scheduledAt: lesson.scheduled_at,
    embedUrl: embedUrl.toString(),
    moderator,
  }
}
