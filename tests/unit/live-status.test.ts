import { describe, expect, it } from 'vitest'
import { liveStatus } from '../../src/modules/live-classes/status'

const start = '2026-12-03T22:00:00.000Z'
const at = (iso: string) => new Date(iso)

describe('liveStatus', () => {
  it('sin horario queda a confirmar', () => {
    expect(liveStatus(null, at(start))).toBe('unscheduled')
  })

  it('distingue programada, por comenzar, en vivo y finalizada', () => {
    expect(liveStatus(start, at('2026-12-03T21:00:00.000Z'))).toBe('upcoming')
    expect(liveStatus(start, at('2026-12-03T21:50:00.000Z'))).toBe('soon')
    expect(liveStatus(start, at('2026-12-03T22:00:00.000Z'))).toBe('live')
    expect(liveStatus(start, at('2026-12-04T00:59:00.000Z'))).toBe('live')
    expect(liveStatus(start, at('2026-12-04T01:00:00.000Z'))).toBe('ended')
  })
})
