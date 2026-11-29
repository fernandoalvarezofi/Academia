import type { LucideIcon } from 'lucide-react'

export type ArtTone = 'brand' | 'blue' | 'yellow' | 'pink' | 'green' | 'violet'

const artTones: Record<ArtTone, { bg: string; ink: string }> = {
  brand: { bg: 'from-brand-800 to-brand-900', ink: 'text-brand-100' },
  blue: { bg: 'from-block-blue to-[#3557d6]', ink: 'text-white' },
  yellow: { bg: 'from-block-yellow to-[#f2b705]', ink: 'text-ink-900' },
  pink: { bg: 'from-block-pink to-[#e45fbd]', ink: 'text-ink-900' },
  green: { bg: 'from-brand-500 to-brand-700', ink: 'text-white' },
  violet: { bg: 'from-block-violet to-[#6a3ae0]', ink: 'text-white' },
}

export function CircuitArt({
  tone,
  icon: Icon,
  className = '',
}: {
  tone: ArtTone
  icon: LucideIcon
  className?: string
}) {
  const colors = artTones[tone]
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden bg-gradient-to-br ${colors.bg} ${colors.ink} ${className}`}
    >
      <svg
        viewBox="0 0 200 200"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full opacity-25"
      >
        <g fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M0 40h60l20 20h40l20-20h60M0 100h30l20-20h60l20 20h70M0 160h80l20-20h40l20 20h40" />
          <path d="M40 0v30l20 20v40M120 0v40l-20 20v50l20 20v70M170 0v60l-20 20v120" />
        </g>
        <g fill="currentColor">
          <circle cx="60" cy="40" r="3" />
          <circle cx="140" cy="40" r="3" />
          <circle cx="110" cy="80" r="3" />
          <circle cx="100" cy="160" r="3" />
          <circle cx="150" cy="80" r="3" />
          <circle cx="60" cy="90" r="3" />
        </g>
      </svg>
      <div className="absolute -right-10 -bottom-10 size-40 rounded-full bg-white/10" />
      <Icon
        className="absolute top-1/2 left-1/2 size-16 -translate-x-1/2 -translate-y-1/2 drop-shadow-sm md:size-20"
        strokeWidth={1.5}
      />
    </div>
  )
}
