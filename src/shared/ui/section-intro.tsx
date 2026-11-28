import type { ReactNode } from 'react'

type SectionIntroProps = {
  overline: string
  titleId: string
  title: ReactNode
  description?: string
  centered?: boolean
  className?: string
}

export function SectionIntro({
  overline,
  titleId,
  title,
  description,
  centered = false,
  className = '',
}: SectionIntroProps) {
  return (
    <div className={`${centered ? 'mx-auto max-w-editorial text-center' : ''} ${className}`}>
      <p className="font-mono text-overline text-fg-accent uppercase">{overline}</p>
      <h2 id={titleId} className="mt-4 text-h2-mobile md:text-h2">
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 max-w-xl text-body-lg-mobile text-fg-secondary md:text-body-lg ${centered ? 'mx-auto' : ''}`}
        >
          {description}
        </p>
      )}
    </div>
  )
}
