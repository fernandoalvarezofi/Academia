import { describe, expect, it } from 'vitest'
import { toCsv } from '../../src/modules/reports/csv'

describe('toCsv', () => {
  it('escapa comillas y separa filas con CRLF con BOM para Excel', () => {
    expect(toCsv([['Nombre', 'Nota'], ['Ana "la" Pérez', 90]])).toBe('﻿"Nombre","Nota"\r\n"Ana ""la"" Pérez","90"\r\n')
  })

  it('neutraliza fórmulas para evitar inyección en planillas', () => {
    expect(toCsv([['=HYPERLINK("x")', '+1', '-2', '@SUM(A1)']])).toBe(
      '﻿"\'=HYPERLINK(""x"")","\'+1","\'-2","\'@SUM(A1)"\r\n',
    )
  })

  it('no altera números ni celdas vacías', () => {
    expect(toCsv([[-5, null, 0]])).toBe('﻿"-5","","0"\r\n')
  })
})
