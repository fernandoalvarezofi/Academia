import { createHmac } from 'node:crypto'

export type RoomTokenInput = {
  appId: string
  secret: string
  domain: string
  room: string
  user: { id: string; name: string }
  moderator: boolean
  issuedAt: number
  ttlSeconds: number
}

function base64Url(value: string): string {
  return Buffer.from(value).toString('base64url')
}

export function roomNameForLesson(lessonId: string): string {
  return `clase-${lessonId}`
}

export function signRoomToken(input: RoomTokenInput): string {
  const header = { alg: 'HS256', typ: 'JWT' }
  const payload = {
    iss: input.appId,
    aud: input.appId,
    sub: input.domain,
    room: input.room,
    nbf: input.issuedAt - 30,
    exp: input.issuedAt + input.ttlSeconds,
    moderator: input.moderator,
    context: {
      user: {
        id: input.user.id,
        name: input.user.name,
        moderator: input.moderator,
        affiliation: input.moderator ? 'owner' : 'member',
      },
    },
  }
  const unsigned = `${base64Url(JSON.stringify(header))}.${base64Url(JSON.stringify(payload))}`
  const signature = createHmac('sha256', input.secret).update(unsigned).digest('base64url')
  return `${unsigned}.${signature}`
}
