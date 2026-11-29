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

const traces = [
  'M0 40h60l20 20h40l20-20h60',
  'M0 100h30l20-20h60l20 20h70',
  'M0 160h80l20-20h40l20 20h40',
  'M40 0v30l20 20v40',
  'M120 0v40l-20 20v50l20 20v70',
  'M170 0v60l-20 20v120',
]

const nodes = [
  [60, 40],
  [140, 40],
  [110, 80],
  [100, 160],
  [150, 80],
  [60, 90],
] as const

type CircuitArtProps = {
  tone: ArtTone
  icon: LucideIcon
  className?: string
  animated?: boolean
  iconClassName?: string
}

export function CircuitArt({
  tone,
  icon: Icon,
  className = '',
  animated = false,
  iconClassName = 'size-16 md:size-20',
}: CircuitArtProps) {
  const colors = artTones[tone]
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden bg-gradient-to-br ${colors.bg} ${colors.ink} ${className}`}
    >
      <svg
        viewBox="0 0 200 200"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
      >
        <g fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.25">
          {traces.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        {animated ? (
          <g fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round">
            {traces.map((d, index) => (
              <path
                key={d}
                d={d}
                pathLength={200}
                strokeDasharray="18 182"
                className="animate-circuit-flow"
                style={{
                  animationDelay: `${index * -0.7}s`,
                  animationDuration: `${3 + (index % 3) * 0.8}s`,
                }}
              />
            ))}
          </g>
        ) : null}
        <g fill="currentColor">
          {nodes.map(([cx, cy], index) => (
            <circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r="3"
              opacity={animated ? undefined : 0.25}
              className={
                animated
                  ? '[transform-origin:center] animate-node-pulse [transform-box:fill-box]'
                  : undefined
              }
              style={animated ? { animationDelay: `${index * 0.4}s` } : undefined}
            />
          ))}
        </g>
      </svg>
      <div className="absolute -right-10 -bottom-10 size-40 rounded-full bg-white/10" />
      {animated ? (
        <>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-sheen bg-gradient-to-r from-transparent via-white/25 to-transparent" />
          <div className="absolute top-1/2 left-1/2 size-32 animate-float md:size-36">
            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-white/30" />
            <span className="absolute inset-0 flex items-center justify-center rounded-full bg-white/40 shadow-[0_12px_40px_-12px_rgb(0_0_0/0.35)] ring-1 ring-white/60 backdrop-blur-md">
              <Icon className="size-14 md:size-16" strokeWidth={1.5} />
            </span>
          </div>
        </>
      ) : (
        <Icon
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow-sm ${iconClassName}`}
          strokeWidth={1.5}
        />
      )}
    </div>
  )
}
