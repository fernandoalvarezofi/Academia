import { conditionLabels, type GradeCondition } from '../format'

const tones: Record<GradeCondition, string> = {
  approved: 'bg-status-success-bg text-status-success-fg',
  failed: 'bg-status-danger-bg text-status-danger-fg',
  absent: 'bg-status-neutral-bg text-status-neutral-fg',
}

export function ConditionBadge({
  condition,
  provisional = false,
}: {
  condition: GradeCondition
  provisional?: boolean
}) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-caption ${tones[condition]}`}>
      {conditionLabels[condition]}
      {provisional ? ' · provisorio' : ''}
    </span>
  )
}
