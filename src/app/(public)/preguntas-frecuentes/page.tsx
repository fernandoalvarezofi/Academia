import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'
import { Container } from '@/shared/ui/container'
import { PageIntro } from '@/modules/portal/components/page-intro'
import { faqGroups } from '@/modules/portal/faq'

export const metadata: Metadata = {
  title: 'Preguntas frecuentes',
  description:
    'Inscripción, cursada, evaluaciones y certificados: respuestas a las dudas más comunes.',
  alternates: { canonical: '/preguntas-frecuentes' },
}

export default function FaqPage() {
  return (
    <>
      <PageIntro
        eyebrow="Ayuda"
        title="Preguntas frecuentes"
        description="Respuestas rápidas sobre la inscripción, la cursada y los certificados."
      />
      <Container className="grid gap-12 py-12 sm:py-16 lg:grid-cols-[14rem_1fr]">
        <nav aria-label="Temas" className="hidden lg:block">
          <ul className="sticky top-28 flex flex-col gap-2">
            {faqGroups.map((group, index) => (
              <li key={group.title}>
                <a href={`#tema-${index}`} className="text-label text-fg-secondary hover:text-fg">
                  {group.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-12">
          {faqGroups.map((group, index) => (
            <section
              key={group.title}
              id={`tema-${index}`}
              aria-labelledby={`tema-${index}-titulo`}
              className="scroll-mt-28"
            >
              <h2 id={`tema-${index}-titulo`} className="text-h3 text-fg">
                {group.title}
              </h2>
              <div className="mt-5 flex flex-col gap-3">
                {group.items.map((item) => (
                  <details
                    key={item.question}
                    className="group rounded-xl border border-line bg-raised open:border-line-strong"
                  >
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-body font-semibold text-fg [&::-webkit-details-marker]:hidden">
                      {item.question}
                      <ChevronDown
                        aria-hidden="true"
                        className="size-5 shrink-0 text-fg-muted transition-transform duration-200 group-open:rotate-180"
                      />
                    </summary>
                    <p className="px-5 pb-5 text-body text-fg-secondary">{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}
          <p className="text-body text-fg-secondary">
            ¿Tenés otra duda sobre el tratamiento de tus datos? Leé la{' '}
            <Link href="/privacidad" className="text-link hover:text-link-hover">
              política de privacidad
            </Link>
            .
          </p>
        </div>
      </Container>
    </>
  )
}
