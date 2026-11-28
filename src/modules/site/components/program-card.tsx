import { GridPattern } from '@/shared/ui/grid-pattern'
import type { ProgramPreview } from '../home-content'

type CompactProgramCardProps = {
  program: ProgramPreview
  isFeatured: boolean
  isWide: boolean
}

function CoverPlaceholder() {
  return (
    <div aria-hidden="true" className="absolute inset-0 bg-surface">
      <GridPattern className="text-line-subtle" />
      <div className="absolute -right-10 -bottom-12 size-40 rounded-full bg-radial from-selected to-transparent to-70%" />
      <svg
        viewBox="0 0 48 56"
        focusable="false"
        className="absolute top-1/2 left-1/2 h-1/3 -translate-x-1/2 -translate-y-1/2 text-line-strong"
      >
        <path
          d="M24 2 4 10v16c0 13 8.5 23 20 28 11.5-5 20-15 20-28V10L24 2Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  )
}

export function CompactProgramCard({ program, isFeatured, isWide }: CompactProgramCardProps) {
  return (
    <article>
      <div
        className={`relative overflow-hidden rounded-md ${isFeatured ? 'shadow-glow' : 'shadow-card'} ${
          isWide ? 'aspect-video' : 'aspect-square sm:aspect-4/3'
        }`}
      >
        <CoverPlaceholder />
        <div className="absolute inset-x-2 top-2 flex">
          <span className="truncate rounded-sm glass px-2 py-1 font-mono text-overline text-fg uppercase max-sm:tracking-normal">
            {program.typeLabel}
          </span>
        </div>
        {program.durationLabel && (
          <span className="absolute bottom-2 left-2 rounded-sm glass px-2 py-1 font-mono text-caption text-fg">
            {program.durationLabel}
          </span>
        )}
      </div>
      <h3 className="mt-3 text-h4 text-fg">{program.title}</h3>
      {program.coordinationLabel && (
        <p className="mt-1 text-body-sm text-fg-secondary">{program.coordinationLabel}</p>
      )}
      {!program.isEnrollmentOpen && (
        <span className="mt-2 inline-flex rounded-sm bg-status-neutral-bg px-2 py-0.5 text-caption font-medium text-status-neutral-fg">
          Inscripción cerrada
        </span>
      )}
    </article>
  )
}
