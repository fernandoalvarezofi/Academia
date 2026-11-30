import { describe, expect, it } from 'vitest'
import {
  formatGrade,
  parseComponents,
  parseGradeInput,
  percentToGrade,
} from '../../src/modules/grading/format'

describe('parseGradeInput', () => {
  it('acepta notas dentro de la escala con coma o punto', () => {
    expect(parseGradeInput('7', 1, 10)).toBe(7)
    expect(parseGradeInput('7,5', 1, 10)).toBe(7.5)
    expect(parseGradeInput(' 9.25 ', 1, 10)).toBe(9.25)
  })

  it('vacío significa borrar la nota', () => {
    expect(parseGradeInput('', 1, 10)).toBeNull()
    expect(parseGradeInput('   ', 1, 10)).toBeNull()
  })

  it('rechaza valores fuera de escala o con otro formato', () => {
    expect(parseGradeInput('11', 1, 10)).toBe('invalid')
    expect(parseGradeInput('0', 1, 10)).toBe('invalid')
    expect(parseGradeInput('-3', 0, 100)).toBe('invalid')
    expect(parseGradeInput('7.123', 1, 10)).toBe('invalid')
    expect(parseGradeInput('siete', 1, 10)).toBe('invalid')
    expect(parseGradeInput(null, 1, 10)).toBe('invalid')
  })
})

describe('percentToGrade', () => {
  const scale = { scaleMin: 1, scaleMax: 10, decimals: 0 }

  it('convierte el porcentaje guardado a la escala del curso', () => {
    expect(percentToGrade(0, scale)).toBe(1)
    expect(percentToGrade(100, scale)).toBe(10)
    expect(percentToGrade(80, scale)).toBe(8)
    expect(percentToGrade(80, { ...scale, decimals: 1 })).toBe(8.2)
  })

  it('recupera la misma nota que cargó el docente', () => {
    const percent = ((7 - 1) * 100) / (10 - 1)
    expect(percentToGrade(percent, scale)).toBe(7)
    expect(percentToGrade(((7.5 - 1) * 100) / 9, { ...scale, decimals: 2 })).toBe(7.5)
  })

  it('sin nota no inventa un valor', () => {
    expect(percentToGrade(null, scale)).toBeNull()
  })
})

describe('formatGrade', () => {
  it('muestra un guion cuando no hay nota', () => {
    expect(formatGrade(null)).toBe('—')
  })

  it('respeta los decimales del curso con formato argentino', () => {
    expect(formatGrade(7.5, 2)).toBe('7,50')
    expect(formatGrade(8)).toBe('8')
  })
})

describe('parseComponents', () => {
  it('valida el detalle que devuelve la base', () => {
    const parsed = parseComponents([
      {
        id: '00000000-0000-4000-8000-000000000021',
        title: 'Parcial',
        kind: 'manual',
        weight: 50,
        required: true,
        percent: null,
        grade: null,
      },
    ])
    expect(parsed).toHaveLength(1)
    expect(() => parseComponents([{ id: 'x' }])).toThrow()
  })
})
