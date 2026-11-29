import { describe, expect, it } from 'vitest'
import { isoToLocalInput, localInputToIso } from '../../src/shared/time/academy-time'

describe('localInputToIso', () => {
  it('interpreta la hora cargada como hora de Argentina', () => {
    expect(localInputToIso('2026-12-03T19:00')).toBe('2026-12-03T22:00:00.000Z')
  })

  it('descarta valores vacíos o con otro formato', () => {
    expect(localInputToIso(undefined)).toBeNull()
    expect(localInputToIso('')).toBeNull()
    expect(localInputToIso('03/12/2026 19:00')).toBeNull()
    expect(localInputToIso('2026-12-03T19:00; drop')).toBeNull()
  })
})

describe('isoToLocalInput', () => {
  it('muestra en el formulario la misma hora que se cargó', () => {
    expect(isoToLocalInput('2026-12-03T22:00:00.000Z')).toBe('2026-12-03T19:00')
    expect(isoToLocalInput(localInputToIso('2026-01-01T00:30'))).toBe('2026-01-01T00:30')
  })

  it('devuelve vacío cuando no hay horario', () => {
    expect(isoToLocalInput(null)).toBe('')
  })
})
