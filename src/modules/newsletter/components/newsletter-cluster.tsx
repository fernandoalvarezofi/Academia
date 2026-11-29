import { ArrowRight } from 'lucide-react'
import { Container } from '@/shared/ui/container'

function NewsletterComingSoon() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div aria-disabled="true" className="flex rounded-xl bg-white/90 p-1.5 opacity-70">
        <span className="flex min-w-0 flex-1 items-center px-3 text-body text-ink-500">
          Tu correo
        </span>
        <span className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-action px-5 text-label text-fg-on-action">
          <ArrowRight aria-hidden="true" className="size-4" />
          Suscribirme
        </span>
      </div>
      <p className="flex items-center gap-2 text-body-sm text-brand-100">
        <span className="rounded-full bg-gold-400 px-2.5 py-0.5 text-caption font-semibold text-ink-900">
          Próximamente
        </span>
        Muy pronto vas a poder suscribirte desde acá.
      </p>
    </div>
  )
}

const mailRows = [117, 129, 141, 153]
const dotGrid = [180, 195, 210, 225].flatMap((cy) =>
  [210, 225, 240, 255, 270, 285, 300].map((cx) => [cx, cy] as const),
)

function MailIllustration() {
  return (
    <svg viewBox="0 0 420 300" aria-hidden="true" className="h-auto w-full max-w-sm">
      <circle cx="245" cy="120" r="85" className="fill-brand-100" />
      <g className="fill-brand-500/50">
        {dotGrid.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2" />
        ))}
      </g>
      <g className="stroke-brand-900" fill="none" strokeLinejoin="round">
        <rect
          x="75"
          y="75"
          width="180"
          height="115"
          rx="8"
          className="fill-white"
          strokeWidth="2.5"
        />
        <rect x="85" y="85" width="160" height="95" className="fill-brand-100" strokeWidth="2" />
        <rect x="120" y="96" width="115" height="75" className="fill-white" strokeWidth="1.5" />
        <path d="M120 106h115M145 96v10M170 96v10" strokeWidth="1.5" />
        {mailRows.map((y) => (
          <path key={y} d={`M139 ${y}h86`} strokeWidth="1.5" />
        ))}
        <path d="M92 112h20M92 119h20M92 126h20M92 133h20" strokeWidth="2" />
        <path d="M75 190h180l20 30H55Z" className="fill-white" strokeWidth="2.5" />
        <path d="M55 220h220l-5 6H60Z" className="fill-white" strokeWidth="2" />
        <path d="M130 208h70l5 10h-80Z" className="fill-white" strokeWidth="1.5" />
      </g>
      <path d="M85 196h160l5 8H80Z" className="fill-brand-900" />
      <g className="fill-brand-500/60">
        {mailRows.map((y) => (
          <rect key={y} x="127" y={y - 3} width="6" height="6" />
        ))}
      </g>
      <g
        transform="translate(275 45)"
        className="stroke-brand-900"
        fill="none"
        strokeLinejoin="round"
      >
        <rect width="88" height="58" className="fill-white" strokeWidth="2.2" />
        <path d="M0 0l44 34L88 0M0 58l32-32M88 58L56 26" strokeWidth="2.2" />
        <path d="M98 12h24M104 26h28M98 40h20" strokeWidth="2" className="stroke-brand-600" />
      </g>
    </svg>
  )
}

export function NewsletterSection() {
  return (
    <section aria-labelledby="boletin-titulo" className="bg-canvas py-16 md:py-24">
      <Container>
        <NewsletterCluster />
      </Container>
    </section>
  )
}

function NewsletterCluster() {
  return (
    <div className="grid w-full overflow-hidden rounded-2xl text-left shadow-raised md:grid-cols-2">
      <div className="flex flex-col justify-center gap-6 bg-brand-900 px-6 py-10 text-white sm:px-10 md:py-12 lg:px-14">
        <span
          aria-hidden="true"
          className="inline-flex size-20 items-center justify-center rounded-full font-display text-h2-mobile font-extrabold tracking-tight ring-2 ring-white"
        >
          CL
        </span>
        <h2 id="boletin-titulo" className="max-w-md font-display text-h3 md:text-h2-mobile">
          ¿Querés recibir novedades y actualizaciones de las capacitaciones?
        </h2>
        <NewsletterComingSoon />
      </div>
      <div className="flex items-center justify-center bg-cream-50 px-6 py-10 md:px-10">
        <MailIllustration />
      </div>
    </div>
  )
}
