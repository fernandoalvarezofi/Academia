import Image from 'next/image'
import Link from 'next/link'
import type { Route } from 'next'
import { GridPattern } from '@/shared/ui/grid-pattern'
import { formatDate } from '../format-date'

export type ProgramPreview = {
  id: string
  href: Route
  typeLabel: string
  areaLabel?: string
  title: string
  summary?: string
  details: string[]
  isEnrollmentOpen: boolean
  startsOn?: string
  cover?: { url: string; alt: string }
}

type ProgramCoverProps = {
  program: ProgramPreview
  aspectClass: string
  sizes: string
}

function ProgramCover({ program, aspectClass, sizes }: ProgramCoverProps) {
  return (
    <div className={`relative overflow-hidden bg-surface ${aspectClass}`}>
      {program.cover ? (
        <Image
          src={program.cover.url}
          alt={program.cover.alt}
          fill
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <>
          <GridPattern className="text-line-subtle" />
          <p
            aria-hidden="true"
            className="absolute inset-x-4 bottom-4 line-clamp-3 text-h3 text-fg-secondary"
          >
            {program.title}
          </p>
        </>
      )}
    </div>
  )
}

function EnrollmentBadge({ isOpen }: { isOpen: boolean }) {
  return (
    <span
      className={`inline-flex items-center self-start rounded-sm px-2 py-0.5 text-caption font-medium ${
        isOpen
          ? 'bg-status-success-bg text-status-success-fg'
          : 'bg-status-neutral-bg text-status-neutral-fg'
      }`}
    >
      {isOpen ? 'Inscripción abierta' : 'Inscripción cerrada'}
    </span>
  )
}

const cardTitleLinkClasses = 'after:absolute after:inset-0 group-hover:underline'

export function ProgramCard({ program }: { program: ProgramPreview }) {
  const category = [program.typeLabel, program.areaLabel].filter(Boolean).join(' · ')

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg bg-surface shadow-card transition duration-300 ease-out-quint focus-within:-translate-y-1 focus-within:shadow-raised hover:-translate-y-1 hover:shadow-raised">
      <ProgramCover
        program={program}
        aspectClass="aspect-video"
        sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
      />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="font-mono text-overline text-fg-muted uppercase">{category}</p>
        <h3 className="text-h4">
          <Link href={program.href} className={cardTitleLinkClasses}>
            {program.title}
          </Link>
        </h3>
        {program.summary && (
          <p className="line-clamp-1 text-body-sm text-fg-secondary">{program.summary}</p>
        )}
        {program.details.length > 0 && (
          <p className="font-mono text-caption text-fg-muted">{program.details.join(' · ')}</p>
        )}
        <div className="mt-auto pt-2">
          <EnrollmentBadge isOpen={program.isEnrollmentOpen} />
        </div>
      </div>
    </article>
  )
}

type CompactProgramCardProps = {
  program: ProgramPreview
  isFeatured: boolean
}

export function CompactProgramCard({ program, isFeatured }: CompactProgramCardProps) {
  return (
    <article className="group relative w-34 shrink-0 snap-start md:w-46">
      <div
        className={`relative overflow-hidden rounded-md shadow-raised transition duration-300 ease-out-quint group-focus-within:-translate-y-1 group-hover:-translate-y-1 ${
          isFeatured ? 'group-focus-within:shadow-glow group-hover:shadow-glow' : ''
        }`}
      >
        <ProgramCover program={program} aspectClass="aspect-4/5" sizes="184px" />
        <span className="absolute top-2 left-2 rounded-sm glass px-2 py-1 font-mono text-overline text-fg uppercase">
          {program.typeLabel}
        </span>
      </div>
      <h3 className="mt-3 text-h4">
        <Link href={program.href} className={cardTitleLinkClasses}>
          {program.title}
        </Link>
      </h3>
      {program.startsOn && (
        <p className="mt-1 font-mono text-caption text-fg-muted">
          <time dateTime={program.startsOn}>{formatDate(program.startsOn)}</time>
        </p>
      )}
    </article>
  )
}
