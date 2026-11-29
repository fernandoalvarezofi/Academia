export type LiveStatus = 'unscheduled' | 'upcoming' | 'soon' | 'live' | 'ended'

const MINUTE = 60 * 1000
export const SOON_WINDOW_MINUTES = 15
export const LIVE_WINDOW_MINUTES = 180

export function liveStatus(scheduledAt: string | null, now: Date): LiveStatus {
  if (!scheduledAt) return 'unscheduled'
  const start = new Date(scheduledAt).getTime()
  const current = now.getTime()
  if (current < start - SOON_WINDOW_MINUTES * MINUTE) return 'upcoming'
  if (current < start) return 'soon'
  if (current < start + LIVE_WINDOW_MINUTES * MINUTE) return 'live'
  return 'ended'
}

export const liveStatusLabels: Record<LiveStatus, string> = {
  unscheduled: 'Horario a confirmar',
  upcoming: 'Programada',
  soon: 'Por comenzar',
  live: 'En vivo ahora',
  ended: 'Finalizada',
}
