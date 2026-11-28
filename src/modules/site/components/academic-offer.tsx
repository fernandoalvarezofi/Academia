import { Container } from '@/shared/ui/container'
import { DemoBadge } from '@/shared/ui/demo-label'
import { GridPattern } from '@/shared/ui/grid-pattern'
import { SectionIntro } from '@/shared/ui/section-intro'
import { homeSectionIds } from '../content'
import type { AreaPreview, OfferTypePreview } from '../home-content'

type AcademicOfferProps = {
  offerTypes: OfferTypePreview[]
  areas: AreaPreview[]
  isDemo: boolean
}

function programCountLabel(count: number) {
  return count === 1 ? '1 programa' : `${count} programas`
}

function OfferTypeRows({ offerTypes }: { offerTypes: OfferTypePreview[] }) {
  return (
    <ul className="grid border-t border-line md:grid-cols-2 md:gap-6">
      {offerTypes.map((offerType) => (
        <li
          key={offerType.id}
          className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-6"
        >
          <h3 className="text-h3 font-bold text-fg md:text-h2-mobile">{offerType.label}</h3>
          <span className="font-mono text-caption text-fg-muted">
            {programCountLabel(offerType.programCount)}
          </span>
        </li>
      ))}
    </ul>
  )
}

function AreaBlocks({ areas }: { areas: AreaPreview[] }) {
  return (
    <ol className="grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {areas.map((area, index) => (
        <li key={area.id}>
          <div className="relative flex aspect-video flex-col justify-between overflow-hidden rounded-lg bg-surface p-5 shadow-card sm:aspect-square md:aspect-4/3 md:p-6">
            <GridPattern className="text-line-subtle" />
            <span className="relative font-mono text-caption text-fg-muted">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="relative text-h3 font-bold tracking-tight text-fg md:text-h2">
              {area.name}
            </h3>
          </div>
          <p className="mt-3 text-body-sm text-fg-secondary">
            {programCountLabel(area.programCount)}
          </p>
        </li>
      ))}
    </ol>
  )
}

export function AcademicOffer({ offerTypes, areas, isDemo }: AcademicOfferProps) {
  if (offerTypes.length === 0 && areas.length === 0) return null

  return (
    <section
      id={homeSectionIds.offer}
      aria-labelledby="oferta-titulo"
      className="py-20 md:py-28 lg:py-32"
    >
      <Container>
        <div className="flex flex-col gap-4 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
          <SectionIntro
            overline="Oferta académica"
            titleId="oferta-titulo"
            title="Elegí qué estudiar"
          />
          {isDemo && <DemoBadge className="self-start md:self-auto" />}
        </div>
        <div className="mt-10 space-y-14">
          {offerTypes.length > 0 && <OfferTypeRows offerTypes={offerTypes} />}
          {areas.length > 0 && <AreaBlocks areas={areas} />}
        </div>
      </Container>
    </section>
  )
}
