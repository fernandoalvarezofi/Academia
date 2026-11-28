import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import type { Route } from 'next'
import { Container } from '@/shared/ui/container'
import { PageIntro } from '@/modules/portal/components/page-intro'
import { certificateCodeSchema } from '@/modules/certificates/services'

export const metadata: Metadata = {
  title: 'Validar certificado',
  description: 'Verificá la autenticidad de un certificado emitido por la Academia de Ciberseguridad.',
}

type Props = { searchParams: Promise<{ codigo?: string }> }

export default async function CertificateLookupPage({ searchParams }: Props) {
  const { codigo } = await searchParams
  const parsed = codigo === undefined ? null : certificateCodeSchema.safeParse(codigo)
  if (parsed?.success) redirect(`/certificados/${parsed.data}` as Route)

  return (
    <>
      <PageIntro
        eyebrow="Certificados"
        title="Validar un certificado"
        description="Ingresá el código que figura en el certificado para comprobar que fue emitido por la academia."
      />
      <Container className="py-12 sm:py-16">
        <form method="get" className="flex max-w-xl flex-col gap-3 sm:flex-row sm:items-start">
          <div className="flex flex-1 flex-col gap-1.5">
            <label htmlFor="codigo" className="text-label text-fg">Código del certificado</label>
            <input
              id="codigo"
              name="codigo"
              required
              defaultValue={codigo ?? ''}
              placeholder="XXXX-XXXX-XXXX-XXXX"
              autoComplete="off"
              spellCheck={false}
              aria-invalid={parsed && !parsed.success ? true : undefined}
              aria-describedby={parsed && !parsed.success ? 'codigo-error' : undefined}
              className="min-h-11 rounded-md border border-line-control bg-sunken px-3 font-mono text-body uppercase text-fg placeholder:text-fg-muted focus-visible:border-focus focus-visible:outline-none"
            />
            {parsed && !parsed.success ? (
              <p id="codigo-error" className="text-body-sm text-status-danger-fg">
                El código tiene 16 caracteres en cuatro grupos separados por guiones.
              </p>
            ) : null}
          </div>
          <button
            type="submit"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-action px-5 text-label text-fg-on-action hover:bg-action-hover sm:mt-7"
          >
            Validar
          </button>
        </form>
      </Container>
    </>
  )
}
