import { describe, expect, it } from 'vitest'
import {
  PROGRAM_SEARCH_MAX_LENGTH,
  likePattern,
  normalizeSearch,
} from '../../src/modules/portal/search'

describe('normalizeSearch', () => {
  it('descarta búsquedas vacías o solo con espacios', () => {
    expect(normalizeSearch(undefined)).toBeUndefined()
    expect(normalizeSearch('   ')).toBeUndefined()
  })

  it('colapsa espacios y recorta al máximo permitido', () => {
    expect(normalizeSearch('  análisis   forense ')).toBe('análisis forense')
    expect(normalizeSearch('a'.repeat(200))).toHaveLength(PROGRAM_SEARCH_MAX_LENGTH)
  })
})

describe('likePattern', () => {
  it('busca el texto en cualquier posición', () => {
    expect(likePattern('redes')).toBe('%redes%')
  })

  it('escapa los comodines para que el usuario no los controle', () => {
    expect(likePattern('100%_seguro\\')).toBe('%100\\%\\_seguro\\\\%')
  })
})
