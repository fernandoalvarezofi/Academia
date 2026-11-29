import { Container } from '@/shared/ui/container'
import { legalReviewNotice, type LegalDocument } from '../documents'

const dateFormat = new Intl.DateTimeFormat('es-AR', { dateStyle: 'long', timeZone: 'UTC' })

export function LegalDocumentView({ document }: { document: LegalDocument }) {
  return (
    <Container className="py-14 md:py-20">
      <article className="mx-auto max-w-editorial">
        <header className="border-b border-line pb-8">
          <h1 className="text-h1-mobile text-fg md:text-h1">{document.title}</h1>
          <p className="mt-4 text-body-lg text-fg-secondary">{document.summary}</p>
          <p className="mt-4 text-body-sm text-fg-muted">
            Última actualización: {dateFormat.format(new Date(`${document.updatedAt}T00:00:00Z`))}
          </p>
          <p role="note" className="mt-6 rounded-xl bg-status-warning-bg px-4 py-3 text-body-sm text-status-warning-fg">
            {legalReviewNotice}
          </p>
        </header>
        <div className="flex flex-col gap-10 pt-10">
          {document.sections.map((section, index) => (
            <section key={section.title} aria-labelledby={`seccion-${index}`}>
              <h2 id={`seccion-${index}`} className="text-h3 text-fg">
                {section.title}
              </h2>
              {section.items ? (
                <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-body text-fg-secondary marker:text-fg-accent">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-body text-fg-secondary">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </article>
    </Container>
  )
}
