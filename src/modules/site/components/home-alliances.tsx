const alliances = [
  'Ministerio de Seguridad y Justicia de Catamarca',
  'Colegio de Abogados de Catamarca',
  'Basel Institute on Governance',
  'Center for CIC · Boston University',
  'Universidad Siglo XXI',
  'Ministerio de Justicia de Mendoza',
  'Gobierno de Corrientes',
  'Ourclub',
]

function AllianceRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-12 pr-12">
      {alliances.map((name) => (
        <li
          key={name}
          className="font-display text-h4 whitespace-nowrap text-white/60 transition-colors hover:text-white"
        >
          {name}
        </li>
      ))}
    </ul>
  )
}

export function HomeAlliances() {
  return (
    <section
      aria-labelledby="alianzas-titulo"
      className="overflow-hidden border-y border-white/10 bg-ink-900 py-10"
    >
      <h2
        id="alianzas-titulo"
        className="text-center font-mono text-overline tracking-widest text-accent-300 uppercase"
      >
        Instituciones con las que trabaja el Laboratorio Cliclex
      </h2>
      <div className="group mt-8 flex [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex animate-marquee group-hover:[animation-play-state:paused]">
          <AllianceRow />
          <AllianceRow hidden />
        </div>
      </div>
    </section>
  )
}
