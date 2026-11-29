import { createHmac } from 'node:crypto'
import { describe, expect, it } from 'vitest'
import { roomNameForLesson, signRoomToken } from '../../src/modules/live-classes/token'

const base = {
  appId: 'academia',
  secret: 's'.repeat(32),
  domain: 'aula.example.org',
  room: roomNameForLesson('7f1c2a9e-0000-4000-8000-000000000001'),
  user: { id: 'u-1', name: 'Ana Pérez' },
  issuedAt: 1_800_000_000,
  ttlSeconds: 3600,
}

function decode(token: string) {
  const [header = '', payload = '', signature] = token.split('.')
  return {
    header: JSON.parse(Buffer.from(header, 'base64url').toString()),
    payload: JSON.parse(Buffer.from(payload, 'base64url').toString()),
    signature,
    unsigned: `${header}.${payload}`,
  }
}

describe('signRoomToken', () => {
  it('firma con HS256 y el secreto configurado', () => {
    const token = decode(signRoomToken({ ...base, moderator: false }))
    const expected = createHmac('sha256', base.secret).update(token.unsigned).digest('base64url')
    expect(token.header).toEqual({ alg: 'HS256', typ: 'JWT' })
    expect(token.signature).toBe(expected)
  })

  it('limita el acceso a una sola sala y por tiempo acotado', () => {
    const { payload } = decode(signRoomToken({ ...base, moderator: false }))
    expect(payload.room).toBe('clase-7f1c2a9e-0000-4000-8000-000000000001')
    expect(payload.iss).toBe('academia')
    expect(payload.aud).toBe('academia')
    expect(payload.sub).toBe('aula.example.org')
    expect(payload.exp).toBe(base.issuedAt + 3600)
    expect(payload.nbf).toBeLessThanOrEqual(base.issuedAt)
  })

  it('solo el personal recibe permisos de moderador', () => {
    expect(decode(signRoomToken({ ...base, moderator: false })).payload.context.user).toMatchObject(
      {
        moderator: false,
        affiliation: 'member',
      },
    )
    expect(decode(signRoomToken({ ...base, moderator: true })).payload.context.user).toMatchObject({
      moderator: true,
      affiliation: 'owner',
    })
  })
})
