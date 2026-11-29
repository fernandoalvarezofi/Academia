import { getImageProps } from 'next/image'
import { Container } from '@/shared/ui/container'
import { LightSweep } from '@/shared/ui/light-sweep'

const alt =
  '¡Únete a la lucha contra el ciberdelito y fortalece las nuevas tecnologías! Laboratorio de Lucha contra el Ciberdelito y Fortalecimiento de las Nuevas Tecnologías'

export function CliclexBanner() {
  const {
    props: { srcSet: wideSrcSet },
  } = getImageProps({
    src: '/brand/banner-cliclex.png',
    width: 2048,
    height: 768,
    alt,
    sizes: '(min-width: 1152px) 1120px, 100vw',
  })
  const {
    props: { srcSet: mobileSrcSet, ...mobileProps },
  } = getImageProps({
    src: '/brand/banner-cliclex-mobile.png',
    width: 1024,
    height: 628,
    alt,
    sizes: '100vw',
  })

  return (
    <section
      aria-label="Laboratorio de Lucha contra el Ciberdelito"
      className="bg-canvas py-12 md:py-16"
    >
      <Container>
        <div className="relative -mx-2 overflow-hidden rounded-2xl shadow-raised md:-mx-5 md:rounded-3xl lg:-mx-8">
          <picture>
            <source
              media="(min-width: 768px)"
              srcSet={wideSrcSet}
              sizes="(min-width: 1152px) 1120px, 100vw"
            />
            <img {...mobileProps} srcSet={mobileSrcSet} alt={alt} className="block h-auto w-full" />
          </picture>
          <LightSweep />
        </div>
      </Container>
    </section>
  )
}
