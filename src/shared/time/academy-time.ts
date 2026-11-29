export const ACADEMY_TIME_ZONE = 'America/Argentina/Buenos_Aires'
const ACADEMY_UTC_OFFSET = '-03:00'
const OFFSET_MS = -3 * 60 * 60 * 1000

const LOCAL_INPUT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/

export function localInputToIso(value: string | undefined): string | null {
  if (!value || !LOCAL_INPUT.test(value)) return null
  const date = new Date(`${value}:00${ACADEMY_UTC_OFFSET}`)
  return Number.isNaN(date.getTime()) ? null : date.toISOString()
}

export function isoToLocalInput(iso: string | null): string {
  if (!iso) return ''
  return new Date(new Date(iso).getTime() + OFFSET_MS).toISOString().slice(0, 16)
}

export const academyDateTime = new Intl.DateTimeFormat('es-AR', {
  dateStyle: 'full',
  timeStyle: 'short',
  timeZone: ACADEMY_TIME_ZONE,
})

export const academyShortDateTime = new Intl.DateTimeFormat('es-AR', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: ACADEMY_TIME_ZONE,
})
