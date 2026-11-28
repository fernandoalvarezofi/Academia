import { describe, expect, it } from 'vitest'
import { slugify } from '../../src/modules/institutional/slug'

describe('slugify', () => {
  it('quita acentos, mayúsculas y signos', () => {
    expect(slugify('Introducción a la Ciberseguridad: ¡Nivel 1!')).toBe('introduccion-a-la-ciberseguridad-nivel-1')
  })

  it('colapsa separadores y recorta guiones en los extremos', () => {
    expect(slugify('  --Redes   &  Protocolos--  ')).toBe('redes-protocolos')
  })

  it('respeta el formato que exige la base', () => {
    const slug = slugify('Ñandú '.repeat(40))
    expect(slug.length).toBeLessThanOrEqual(120)
    expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
  })

  it('devuelve vacío si no hay caracteres válidos', () => {
    expect(slugify('¿¡!?')).toBe('')
  })
})
