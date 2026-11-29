import { liveStatusLabels, type LiveStatus } from '../status'

const tones: Record<LiveStatus, string> = {
  unscheduled: 'bg-status-neutral-bg text-status-neutral-fg',
  upcoming: 'bg-status-info-bg text-status-info-fg',
  soon: 'bg-status-warning-bg text-status-warning-fg',
  live: 'bg-status-danger-bg text-status-danger-fg',
  ended: 'bg-status-neutral-bg text-status-neutral-fg',
}

export function LiveStatusBadge({ status }: { status: LiveStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-caption font-semibold ${tones[status]}`}
    >
      {status === 'live' ? (
        <span aria-hidden="true" className="size-1.5 animate-pulse rounded-full bg-current" />
      ) : null}
      {liveStatusLabels[status]}
    </span>
  )
}
