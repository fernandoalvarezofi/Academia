import { Container } from '@/shared/ui/container'
import { SimpleRows } from '@/shared/ui/feature-rows'
import { GridPattern } from '@/shared/ui/grid-pattern'
import { SectionIntro } from '@/shared/ui/section-intro'
import { ViewFrame } from '@/shared/ui/view-frame'
import { certificateFeatures, homeSections } from '../content'
import { BrandName } from './brand-name'

function CertificatePreview() {
  return (
    <div className="bg-subtle p-4 sm:p-6">
      <div className="relative flex aspect-297/210 flex-col justify-between overflow-hidden rounded-sm bg-surface p-5 shadow-card sm:p-8">
        <GridPattern className="text-line-subtle" />
        <div className="relative">
          <p className="text-body-sm font-bold tracking-tight">
            <BrandName />
          </p>
          <p className="mt-1 font-mono text-overline text-fg-muted uppercase">
            Certificado de aprobación
          </p>
        </div>
        <div className="relative">
          <p className="text-caption text-fg-secondary">Se certifica que</p>
          <p className="text-h3">Alumno Demo</p>
          <p className="mt-1 text-caption text-fg-secondary">
            aprobó el <span className="font-semibold text-fg">Curso de ejemplo</span>
          </p>
        </div>
        <p className="relative border-t border-line pt-3 font-mono text-caption text-fg-muted">
          Código <span className="text-fg">DEMO-0000-0000</span>
        </p>
      </div>
    </div>
  )
}

export function CertificatesShowcase() {
  return (
    <section
      id={homeSections.certificates.id}
      aria-labelledby="certificados-titulo"
      className="py-16 md:py-24 lg:py-32"
    >
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1">
          <SectionIntro
            overline="Certificados"
            titleId="certificados-titulo"
            title="Certificados que cualquiera puede verificar."
          />
          <div className="mt-10">
            <SimpleRows rows={certificateFeatures} />
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1">
          <ViewFrame
            viewName="Certificado"
            path="/campus/certificados"
            label="Maqueta de un certificado con datos de demostración: nombre del alumno, curso aprobado y código de verificación."
          >
            <CertificatePreview />
          </ViewFrame>
        </div>
      </Container>
    </section>
  )
}
