import Image from 'next/image'
import Link from 'next/link'
import type { Route } from 'next'
import { GridPattern } from '@/shared/ui/grid-pattern'

export type ProgramPreview = {
  id: string
  href: Route
  typeLabel: string
  title: string
  duration?: string
  coordinator?: string
  cover?: { url: string; alt: string }
}

type OpenProgramsPreviewProps = {
  programs: ProgramPreview[]
}

function isWidePreview(index: number, count: number) {
  return count === 1 || (count === 3 && index === 0)
}

function coverAspectClass(isWide: boolean, count: number) {
  if (isWide) return 'aspect-video'
  return count > 2 ? 'aspect-square md:aspect-4/3' : 'aspect-4/3'
}

function gridColumnsClass(count: number) {
  if (count === 1) return 'grid-cols-1'
  return count === 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-2'
}

export function OpenProgramsPreview({ programs }: OpenProgramsPreviewProps) {
  const count = programs.length

  return (
    <div>
      <h2 className="text-h3 text-fg-inverse">Programas con inscripción abierta</h2>
      <ul className={`mt-6 grid gap-6 ${gridColumnsClass(count)}`}>
        {programs.map((program, index) => {
          const isWide = isWidePreview(index, count)
          return (
            <li key={program.id} className={`group relative ${isWide ? 'col-span-full' : ''}`}>
              <div
                className={`relative overflow-hidden rounded-lg bg-petrol-700 ${coverAspectClass(isWide, count)}`}
              >
                {program.cover ? (
                  <Image
                    src={program.cover.url}
                    alt={program.cover.alt}
                    fill
                    sizes="(min-width: 1024px) 280px, 50vw"
                    className="object-cover"
                  />
                ) : (
                  <GridPattern className="text-line-inverse" />
                )}
                {program.duration && (
                  <span className="absolute bottom-3 left-3 rounded-sm bg-petrol-900 px-2 py-1 font-mono text-caption text-fg-inverse">
                    {program.duration}
                  </span>
                )}
              </div>
              <p className="mt-3 font-mono text-overline text-fg-accent uppercase">
                {program.typeLabel}
              </p>
              <h3 className="mt-1 text-h4 text-fg-inverse">
                <Link
                  href={program.href}
                  className="group-hover:underline after:absolute after:inset-0 after:rounded-lg"
                >
                  {program.title}
                </Link>
              </h3>
              {program.coordinator && (
                <p className="mt-1 text-body-sm text-fg-inverse-secondary">{program.coordinator}</p>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
