import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/shared/ui/container'
import { validateCertificate } from '@/modules/certificates/services'
import { PrintButton } from '@/modules/certificates/components/print-button'

export const metadata: Metadata = {
  title: 'Certificado',
  robots: { index: false, follow: false },
}

const dateFormat = new Intl.DateTimeFormat('es-AR', { dateStyle: 'long' })

type Props = { params: Promise<{ codigo: string }> }

export default async function CertificatePage({ params }: Props) {
  const { codigo } = await params
  const certificate = await validateCertificate(decodeURIComponent(codigo))

  if (!certificate) {
    return (
      <Container className="flex flex-col items-center gap-4 py-20 text-center">
        <p className="font-mono text-overline uppercase text-status-danger-fg">Sin coincidencias</p>
        <h1 className="text-h1-mobile text-fg sm:text-h1">No encontramos un certificado con ese código</h1>
        <p className="max-w-prose text-body text-fg-secondary">
          Revisá que el código esté completo y sin errores. Si el problema persiste, comunicate con la academia.
        </p>
        <Link href="/certificados" className="text-label text-link hover:text-link-hover">Probar con otro código</Link>
      </Container>
    )
  }

  return (
    <Container className="flex flex-col items-center gap-8 py-12 sm:py-16 print:py-0">
      <p className="inline-flex items-center gap-2 rounded-full bg-status-success-bg px-4 py-1.5 text-label text-status-success-fg print:hidden">
        <span aria-hidden="true">✓</span> Certificado válido emitido por la academia
      </p>

      <article
        aria-label="Certificado"
        className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-line bg-raised px-6 py-12 text-center sm:px-14 sm:py-16 print:rounded-none print:border-2 print:border-black print:bg-white print:text-black"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-xl border border-line-subtle print:hidden" />
        <p className="font-mono text-overline uppercase tracking-widest text-fg-accent print:text-black">
          Academia de Ciberseguridad
        </p>
        <h1 className="mt-6 text-h2 text-fg print:text-black">Certificado de aprobación</h1>
        <p className="mt-8 text-body text-fg-secondary print:text-black">Se certifica que</p>
        <p className="mt-2 text-display-mobile text-fg sm:text-display print:text-black">{certificate.student_name}</p>
        <p className="mt-6 text-body text-fg-secondary print:text-black">aprobó el curso</p>
        <p className="mt-2 text-h3 text-fg print:text-black">{certificate.course_title}</p>
        {certificate.course_hours ? (
          <p className="mt-2 text-body text-fg-secondary print:text-black">con una carga horaria de {certificate.course_hours} horas</p>
        ) : null}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 text-body-sm text-fg-secondary sm:flex-row print:text-black">
          <span>Emitido el {dateFormat.format(new Date(certificate.issued_at))}</span>
          <span className="font-mono">Código {certificate.code}</span>
        </div>
      </article>

      <div className="flex flex-col items-center gap-3 print:hidden">
        <PrintButton />
        <p className="max-w-prose text-center text-body-sm text-fg-muted">
          Cualquier persona puede verificar este certificado ingresando el código en esta misma página de la academia.
        </p>
      </div>
    </Container>
  )
}
