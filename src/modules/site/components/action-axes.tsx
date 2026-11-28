import { Container } from '@/shared/ui/container'
import { GridPattern } from '@/shared/ui/grid-pattern'
import { ACTION_AXES_SECTION_ID } from '../constants'
import { actionAxes } from '../content'

type Tone = 'inverse' | 'sunken'

const toneClasses = {
  inverse: { block: 'bg-inverse text-fg-inverse', index: 'text-fg-accent', grid: 'text-line-inverse' },
  sunken: { block: 'bg-sunken text-fg', index: 'text-fg-secondary', grid: 'text-line' },
} as const

const desktopToneClasses = {
  inverse: {
    block: 'lg:bg-inverse lg:text-fg-inverse',
    index: 'lg:text-fg-accent',
    grid: 'lg:text-line-inverse',
  },
  sunken: { block: 'lg:bg-sunken lg:text-fg', index: 'lg:text-fg-secondary', grid: 'lg:text-line' },
} as const

function checkerboardTone(index: number, columns: number): Tone {
  const row = Math.floor(index / columns)
  return (row + (index % columns)) % 2 === 0 ? 'inverse' : 'sunken'
}

export function ActionAxes() {
  return (
    <section
      id={ACTION_AXES_SECTION_ID}
      aria-labelledby="ejes-titulo"
      className="bg-canvas py-16 md:py-20"
    >
      <Container>
        <h2 id="ejes-titulo" className="text-h2-mobile md:text-h2">
          Ejes de acción
        </h2>
        <ol className="mt-8 grid grid-cols-2 gap-4 md:mt-10 md:gap-6 lg:grid-cols-3">
          {actionAxes.map((axis, index) => {
            const tone = toneClasses[checkerboardTone(index, 2)]
            const desktopTone = desktopToneClasses[checkerboardTone(index, 3)]
            return (
              <li
                key={axis}
                className={`relative flex aspect-square flex-col justify-between gap-4 rounded-lg p-4 md:aspect-4/3 md:p-6 ${tone.block} ${desktopTone.block}`}
              >
                <div className="absolute inset-0 overflow-hidden rounded-lg opacity-50">
                  <GridPattern className={`${tone.grid} ${desktopTone.grid}`} />
                </div>
                <span
                  aria-hidden="true"
                  className={`relative font-mono text-h3 font-medium ${tone.index} ${desktopTone.index}`}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="relative text-h4 break-words hyphens-auto md:text-h3">{axis}</h3>
              </li>
            )
          })}
        </ol>
      </Container>
    </section>
  )
}
