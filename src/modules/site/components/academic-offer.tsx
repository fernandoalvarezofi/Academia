import Link from 'next/link'
import type { Route } from 'next'
import { ArrowUpRight, Award, BookOpen, GraduationCap, Layers, Mic, type LucideIcon } from 'lucide-react'
import { Container } from '@/shared/ui/container'
import { DemoBadge } from '@/shared/ui/demo-label'
import { SectionIntro } from '@/shared/ui/section-intro'
import { programTypeLabels, type ProgramType } from '@/modules/portal/labels'
import { homeSectionIds } from '../content'
import type { AreaPreview, OfferTypePreview } from '../home-content'
import { toneAt } from '../tones'

type AcademicOfferProps = {
  offerTypes: OfferTypePreview[]
  areas: AreaPreview[]
  isDemo: boolean
}

const offerIcons: Record<ProgramType, LucideIcon> = {
  diploma: GraduationCap,
  specialization: Award,
  course: BookOpen,
  seminar: Mic,
}

function programCountLabel(count: number) {
  return count === 1 ? '1 programa' : `${count} programas`
}

function OfferTypeTiles({ offerTypes }: { offerTypes: OfferTypePreview[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {offerTypes.map((offerType, index) => {
        const tone = toneAt(index)
        const type = offerType.id as ProgramType
        const Icon = offerIcons[type] ?? Layers
        return (
          <li key={offerType.id}>
            <Link
              href={`/programas?tipo=${programTypeLabels[type].slug}` as Route}
              className={`group relative flex h-full min-h-48 flex-col justify-between gap-8 overflow-hidden rounded-2xl bg-raised p-6 ring-1 ring-line transition duration-200 ease-standard hover:-translate-y-0.5 ${tone.ring}`}
            >
              <span aria-hidden="true" className={`absolute -top-16 -right-16 size-44 rounded-full bg-radial ${tone.glow} to-transparent to-70%`} />
              <span className={`relative inline-flex size-12 items-center justify-center rounded-xl ${tone.bg} ${tone.text}`}>
                <Icon aria-hidden="true" size={24} strokeWidth={1.75} />
              </span>
              <span className="relative flex items-end justify-between gap-4">
                <span>
                  <span className="block text-h3 text-fg">{offerType.label}</span>
                  <span className="mt-1 block text-body-sm text-fg-secondary">{programCountLabel(offerType.programCount)}</span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  size={20}
                  className="shrink-0 text-fg-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                />
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

function AreaTiles({ areas }: { areas: AreaPreview[] }) {
  return (
    <div>
      <h3 className="text-h3 text-fg">Áreas temáticas</h3>
      <ul className="mt-5 flex flex-wrap gap-3">
        {areas.map((area, index) => {
          const tone = toneAt(index + 2)
          return (
            <li key={area.id}>
              <Link
                href="/programas"
                className="inline-flex min-h-11 items-center gap-3 rounded-full bg-raised py-2 pr-4 pl-2 ring-1 ring-line transition-colors duration-150 hover:bg-night-800"
              >
                <span className={`inline-flex size-7 items-center justify-center rounded-full text-caption font-semibold ${tone.bg} ${tone.text}`}>
                  {area.name.charAt(0).toUpperCase()}
                </span>
                <span className="text-label text-fg">{area.name}</span>
                <span className="text-caption text-fg-muted">{area.programCount}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function AcademicOffer({ offerTypes, areas, isDemo }: AcademicOfferProps) {
  if (offerTypes.length === 0 && areas.length === 0) return null

  return (
    <section id={homeSectionIds.offer} aria-labelledby="oferta-titulo" className="py-20 md:py-28">
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionIntro
            overline="Oferta académica"
            titleId="oferta-titulo"
            title="Elegí qué estudiar"
            description="Programas con clases grabadas y en vivo, evaluaciones y certificado verificable."
          />
          {isDemo && <DemoBadge className="self-start md:self-auto" />}
        </div>
        <div className="mt-10 space-y-12">
          {offerTypes.length > 0 && <OfferTypeTiles offerTypes={offerTypes} />}
          {areas.length > 0 && <AreaTiles areas={areas} />}
        </div>
      </Container>
    </section>
  )
}
