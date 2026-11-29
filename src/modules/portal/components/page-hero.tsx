import { X } from 'lucide-react'
import { Container } from '@/shared/ui/container'

const brushEdge =
  'M0 0H34L40 30H56L58 52L44 56L46 90H60L58 118L48 122L50 170H57L55 200L46 204L48 250H58L56 280L44 286L42 330L52 334L50 370L38 376L36 400H0Z'

export function PageHero({ title, eyebrow }: { title: string; eyebrow?: string }) {
  return (
    <Container className="pt-6 sm:pt-10">
      <section className="relative -mx-2 flex overflow-hidden rounded-2xl bg-cream-50 shadow-raised md:-mx-5 md:rounded-3xl lg:-mx-8">
        <div className="relative flex min-h-40 w-[72%] items-center bg-brand-900 sm:min-h-48 md:w-[70%] lg:min-h-64">
          <svg
            aria-hidden="true"
            viewBox="0 0 60 400"
            preserveAspectRatio="none"
            className="absolute inset-y-0 left-full h-full w-5 fill-brand-900 sm:w-8 lg:w-12"
          >
            <path d={brushEdge} />
          </svg>
          <span
            aria-hidden="true"
            className="absolute -right-3 bottom-3 z-10 inline-flex size-6 rotate-12 items-center justify-center rounded-sm bg-black text-white sm:-right-4 sm:size-8 lg:bottom-5 lg:size-9"
          >
            <X className="size-4 sm:size-5 lg:size-6" strokeWidth={3.5} />
          </span>
          <div className="px-5 py-6 sm:px-10 lg:px-14">
            {eyebrow ? (
              <p className="mb-2 font-mono text-overline text-accent-300 uppercase">{eyebrow}</p>
            ) : null}
            <h1 className="font-display text-h2-mobile font-extrabold tracking-tight break-words text-white uppercase sm:text-h1-mobile lg:text-h1">
              {title}
            </h1>
          </div>
        </div>
        <div className="flex flex-1 items-center justify-center pl-4 sm:pl-8 lg:pl-12">
          <span
            aria-hidden="true"
            className="inline-flex size-16 items-center justify-center rounded-full bg-brand-900 font-display text-h4 font-extrabold tracking-tight text-white sm:size-28 sm:text-h1-mobile lg:size-44 lg:text-display"
          >
            CL
          </span>
        </div>
      </section>
    </Container>
  )
}
