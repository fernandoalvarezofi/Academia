import { Check, FileText } from 'lucide-react'
import { Container } from '@/shared/ui/container'
import { SimpleRows } from '@/shared/ui/feature-rows'
import { SectionIntro } from '@/shared/ui/section-intro'
import { ViewFrame } from '@/shared/ui/view-frame'
import { classFeatures, homeSections } from '../content'

type DemoLessonState = 'completed' | 'current' | 'pending'

const demoSyllabus: { title: string; state: DemoLessonState }[] = [
  { title: 'Lección 1 · Título de ejemplo', state: 'completed' },
  { title: 'Lección 2 · Título de ejemplo', state: 'completed' },
  { title: 'Lección 3 · Título de ejemplo', state: 'current' },
  { title: 'Lección 4 · Título de ejemplo', state: 'pending' },
]

function LessonStateIcon({ state }: { state: DemoLessonState }) {
  if (state === 'completed') {
    return <Check size={16} strokeWidth={1.5} className="shrink-0 text-status-success-icon" />
  }
  return (
    <span
      className={`size-3.5 shrink-0 rounded-full border ${state === 'current' ? 'border-focus' : 'border-line-control'}`}
    />
  )
}

function LessonPreview() {
  return (
    <div className="grid md:grid-cols-3">
      <div className="p-4 md:col-span-2">
        <div className="flex aspect-video items-center justify-center rounded-md bg-media">
          <span className="font-mono text-caption text-fg-inverse">Video de la lección</span>
        </div>
        <p className="mt-4 font-mono text-overline text-fg-muted uppercase">Módulo 1 · Lección 3</p>
        <p className="mt-1 text-h4">Título de ejemplo</p>
        <div className="mt-4 flex items-center gap-3 rounded-md border border-line p-3">
          <FileText size={16} strokeWidth={1.5} className="shrink-0 text-fg-secondary" />
          <span className="text-body-sm">Material de ejemplo</span>
          <span className="ml-auto font-mono text-overline text-fg-muted uppercase">PDF</span>
        </div>
      </div>
      <div className="border-t border-line p-4 md:border-t-0 md:border-l">
        <p className="font-mono text-overline text-fg-muted uppercase">Temario</p>
        <ol className="mt-3 space-y-1">
          {demoSyllabus.map((lesson) => (
            <li
              key={lesson.title}
              className={`flex items-center gap-2 rounded-md px-2 py-2 text-caption ${
                lesson.state === 'current' ? 'bg-selected text-fg-accent' : 'text-fg-secondary'
              }`}
            >
              <LessonStateIcon state={lesson.state} />
              {lesson.title}
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

export function ClassesShowcase() {
  return (
    <section
      id={homeSections.classes.id}
      aria-labelledby="clases-titulo"
      className="py-16 md:py-24 lg:py-32"
    >
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          <SectionIntro
            overline="Clases"
            titleId="clases-titulo"
            title="Clases grabadas y en vivo."
            description="Cada clase se publica en el curso, con su video, sus materiales y el temario a mano."
          />
          <div className="mt-10">
            <SimpleRows rows={classFeatures} />
          </div>
        </div>
        <div className="lg:col-span-7">
          <ViewFrame
            viewName="Lección"
            path="/campus/…/leccion"
            label="Maqueta de una lección del campus con datos de demostración: video, material descargable y temario con el avance."
          >
            <LessonPreview />
          </ViewFrame>
        </div>
      </Container>
    </section>
  )
}
