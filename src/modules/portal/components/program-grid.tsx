import Link from 'next/link'
import type { Route } from 'next'
import { formatHours, programTypeLabels } from '../labels'
import type { ProgramSummary } from '../services'

export function ProgramGrid({ programs }: { programs: ProgramSummary[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {programs.map((program) => (
        <li key={program.id}>
          <Link
            href={`/programas/${program.slug}` as Route}
            className="group flex h-full flex-col rounded-xl border border-line bg-raised p-6 transition-colors duration-200 hover:border-line-strong"
          >
            <span className="font-mono text-overline uppercase text-fg-accent">
              {programTypeLabels[program.type].singular}
            </span>
            <span className="mt-3 text-h3 text-fg">{program.title}</span>
            {program.summary ? <span className="mt-2 text-body text-fg-secondary">{program.summary}</span> : null}
            <span className="mt-auto flex items-center justify-between pt-6 text-caption text-fg-muted">
              <span>{formatHours(program.hours) ?? 'Carga horaria a confirmar'}</span>
              <span aria-hidden="true" className="text-fg transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
