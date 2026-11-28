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
