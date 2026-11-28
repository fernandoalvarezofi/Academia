type LabeledRow = {
  label: string
  title: string
  description: string
}

export function LabeledRows({ rows }: { rows: readonly LabeledRow[] }) {
  return (
    <dl className="divide-y divide-line border-y border-line">
      {rows.map((row) => (
        <div key={row.label} className="flex flex-col gap-2 py-5 md:flex-row md:gap-6">
          <dt className="font-mono text-overline text-fg-muted uppercase md:w-36 md:shrink-0 md:pt-1">
            {row.label}
          </dt>
          <dd>
            <p className="text-h4 text-fg">{row.title}</p>
            <p className="mt-1 text-body-sm text-fg-secondary">{row.description}</p>
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function SimpleRows({ rows }: { rows: readonly string[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {rows.map((row) => (
        <li key={row} className="py-4 text-body text-fg">
          {row}
        </li>
      ))}
    </ul>
  )
}
