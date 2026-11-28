import {
  BadgeCheck,
  CirclePlay,
  FileText,
  ListChecks,
  MessageSquare,
  RotateCcw,
  type LucideIcon,
} from 'lucide-react'
import type { ComponentType } from 'react'
import { Container } from '@/shared/ui/container'
import { SectionIntro } from '@/shared/ui/section-intro'
import { campusBenefitRows, homeSectionIds, type CampusBenefitIcon } from '../content'
import {
  AssessmentPreview,
  CampusHomePreview,
  LessonPreview,
  PreviewPanel,
} from './campus-previews'

type CampusBenefitRow = (typeof campusBenefitRows)[number]

const benefitIcons: Record<CampusBenefitIcon, LucideIcon> = {
  progress: RotateCcw,
  messages: MessageSquare,
  video: CirclePlay,
  materials: FileText,
  quiz: ListChecks,
  certificate: BadgeCheck,
}

const previews: Record<CampusBenefitRow['preview'], ComponentType> = {
  campusHome: CampusHomePreview,
  lesson: LessonPreview,
  assessment: AssessmentPreview,
}

type BenefitBlockProps = {
  benefit: CampusBenefitRow['benefits'][number]
  isFeatured: boolean
}

function BenefitBlock({ benefit, isFeatured }: BenefitBlockProps) {
  const Icon = benefitIcons[benefit.icon]

  return (
    <li
      className={`flex min-h-44 flex-col justify-between gap-8 rounded-lg bg-raised p-6 lg:flex-1 ${
        isFeatured ? 'shadow-glow' : 'shadow-card'
      }`}
    >
      <h3 className="text-h2-mobile text-fg lg:text-h3">{benefit.title}</h3>
      <div className="flex items-center justify-between gap-4">
        <span
          className={`rounded-full px-3 py-1 text-label ${
            isFeatured ? 'bg-selected text-fg-accent' : 'bg-status-neutral-bg text-fg-secondary'
          }`}
        >
          {benefit.tag}
        </span>
        <Icon
          aria-hidden="true"
          size={22}
          strokeWidth={1.5}
          className={`shrink-0 ${isFeatured ? 'text-fg-accent' : 'text-fg-muted'}`}
        />
      </div>
    </li>
  )
}

function BenefitRow({ row, rowIndex }: { row: CampusBenefitRow; rowIndex: number }) {
  const isMirrored = rowIndex % 2 === 1
  const Preview = previews[row.preview]

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <ul
        className={`grid gap-4 md:grid-cols-2 lg:col-span-3 lg:flex lg:flex-col ${isMirrored ? 'lg:order-3' : ''}`}
      >
        {row.benefits.map((benefit, benefitIndex) => (
          <BenefitBlock
            key={benefit.tag}
            benefit={benefit}
            isFeatured={rowIndex === 0 && benefitIndex === 0}
          />
        ))}
      </ul>
      <div className="lg:order-2 lg:col-span-6">
        <PreviewPanel viewName={row.viewName} label={row.previewLabel}>
          <Preview />
        </PreviewPanel>
      </div>
      <div
        className={`flex flex-col justify-between gap-8 rounded-lg bg-raised p-6 shadow-card lg:col-span-3 ${isMirrored ? 'lg:order-1' : 'lg:order-3'}`}
      >
        <p className="text-h3 text-fg md:text-h2-mobile lg:text-h3">{row.lead}</p>
        <p className="text-body-sm text-fg-secondary">{row.detail}</p>
      </div>
    </div>
  )
}

export function CampusBento() {
  return (
    <section
      id={homeSectionIds.campus}
      aria-labelledby="campus-titulo"
      className="bg-subtle py-20 md:py-28 lg:py-32"
    >
      <Container>
        <SectionIntro
          overline="Campus"
          titleId="campus-titulo"
          title="Un campus para estudiar sin distracciones."
          description="Todo lo que necesitás para cursar, en un mismo lugar y desde cualquier dispositivo."
        />
        <div className="mt-12 space-y-4 md:mt-16">
          {campusBenefitRows.map((row, rowIndex) => (
            <BenefitRow key={row.viewName} row={row} rowIndex={rowIndex} />
          ))}
        </div>
      </Container>
    </section>
  )
}
