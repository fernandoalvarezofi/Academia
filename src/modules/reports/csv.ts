type Cell = string | number | null

function csvCell(value: Cell): string {
  const text = value === null ? '' : String(value)
  const neutralized = typeof value === 'string' && /^[=+\-@\t\r]/.test(text) ? `'${text}` : text
  return `"${neutralized.replace(/"/g, '""')}"`
}

export function toCsv(rows: Cell[][]): string {
  return `﻿${rows.map((row) => row.map(csvCell).join(',')).join('\r\n')}\r\n`
}
