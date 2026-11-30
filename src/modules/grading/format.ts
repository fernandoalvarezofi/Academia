import { z } from 'zod'
import type { Enums } from '@/shared/supabase/database.types'

export type GradeCondition = Enums<'grade_condition'>
export type ComponentKind = Enums<'grade_component_kind'>
export type AttendanceStatus = Enums<'attendance_status'>

export const conditionLabels: Record<GradeCondition, string> = {
  approved: 'Aprobado',
  failed: 'Desaprobado',
  absent: 'Ausente',
}

export const componentKindLabels: Record<ComponentKind, string> = {
  quiz: 'Cuestionario',
  manual: 'Nota del docente',
  attendance: 'Asistencia',
}

export const attendanceLabels: Record<AttendanceStatus, string> = {
  present: 'Presente',
  absent: 'Ausente',
  excused: 'Justificada',
}

const componentSchema = z.object({
  id: z.uuid(),
  title: z.string(),
  kind: z.enum(['quiz', 'manual', 'attendance']),
  weight: z.number(),
  required: z.boolean(),
  percent: z.number().nullable(),
  grade: z.number().nullable(),
})

export type ComponentResult = z.infer<typeof componentSchema>

export function parseComponents(value: unknown): ComponentResult[] {
  return z.array(componentSchema).parse(value ?? [])
}

export function formatGrade(value: number | null | undefined, decimals = 0): string {
  if (value === null || value === undefined) return '—'
  return value.toLocaleString('es-AR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

export function formatPercent(value: number | null | undefined): string {
  if (value === null || value === undefined) return '—'
  return `${Math.round(value)} %`
}

export function percentToGrade(
  percent: number | null,
  scale: { scaleMin: number; scaleMax: number; decimals: number },
): number | null {
  if (percent === null) return null
  const factor = 10 ** scale.decimals
  const raw = scale.scaleMin + (percent / 100) * (scale.scaleMax - scale.scaleMin)
  return Math.round(raw * factor) / factor
}

export function parseGradeInput(raw: unknown, min: number, max: number): number | null | 'invalid' {
  if (typeof raw !== 'string') return 'invalid'
  const text = raw.trim().replace(',', '.')
  if (text === '') return null
  if (!/^\d+(\.\d{1,2})?$/.test(text)) return 'invalid'
  const value = Number(text)
  return value < min || value > max ? 'invalid' : value
}
