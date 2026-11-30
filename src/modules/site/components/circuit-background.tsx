const traces = [
  'M0 120h220l40 40h260l40-40h300',
  'M0 360h140l40-40h320l40 40h180l40 40h260',
  'M0 620h300l40-40h220l40 40h360',
  'M0 820h180l40-40h400l40 40h220',
  'M600 0v100l40 40v220l-40 40v240',
  'M960 0v180l-40 40v200l40 40v460',
  'M1240 0v260l40 40v160l-40 40v400',
  'M1440 220h-180l-40 40h-220l-40-40h-140',
  'M1440 520h-260l-40 40h-180l-40 40h-120',
  'M1440 760h-140l-40-40h-300l-40 40h-200',
  'M260 900v-120l40-40v-200l-40-40v-140',
  'M780 900v-80l40-40v-160',
]

const nodes = [
  [260, 160],
  [560, 120],
  [180, 320],
  [740, 400],
  [340, 580],
  [640, 360],
  [920, 220],
  [1280, 300],
  [1180, 560],
  [1020, 260],
  [820, 780],
  [300, 740],
  [1300, 720],
  [1100, 760],
] as const

export function CircuitBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-white"
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full text-ink-500"
      >
        <g fill="none" stroke="currentColor" strokeWidth="1" opacity="0.1">
          {traces.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.28">
          {traces.map((d, index) => (
            <path
              key={d}
              d={d}
              pathLength={200}
              strokeDasharray="10 190"
              className="animate-circuit-flow"
              style={{
                animationDelay: `${index * -1.3}s`,
                animationDuration: `${7 + (index % 4) * 1.7}s`,
              }}
            />
          ))}
        </g>
        <g fill="currentColor" opacity="0.22">
          {nodes.map(([cx, cy], index) => (
            <circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r="3.5"
              className="[transform-origin:center] animate-node-pulse [transform-box:fill-box]"
              style={{ animationDelay: `${index * 0.6}s`, animationDuration: '4.2s' }}
            />
          ))}
        </g>
      </svg>
      <div className="absolute inset-y-0 left-0 w-1/4 animate-sheen bg-gradient-to-r from-transparent via-white/60 to-transparent [animation-duration:14s]" />
      <div className="absolute inset-0 bg-white/45 backdrop-blur-[1.5px]" />
    </div>
  )
}
