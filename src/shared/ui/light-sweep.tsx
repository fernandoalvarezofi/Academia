export function LightSweep() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-0 w-1/4 animate-light-sweep"
    >
      <div className="absolute inset-y-[-25%] left-[10%] w-4/5 -skew-x-20 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="absolute inset-y-[-25%] left-[42%] w-[16%] -skew-x-20 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
    </div>
  )
}
