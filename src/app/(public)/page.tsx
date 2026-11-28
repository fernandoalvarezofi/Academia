import { ActionAxes } from '@/modules/site/components/action-axes'
import { ClosingCall } from '@/modules/site/components/closing-call'
import { HomeHero } from '@/modules/site/components/home-hero'
import { LatestPublications } from '@/modules/site/components/latest-publications'

// Programas y publicaciones llegan con sus tablas en M1/M2; hasta entonces sus secciones no se renderizan.
export default function HomePage() {
  return (
    <>
      <HomeHero openPrograms={[]} />
      <ActionAxes />
      <LatestPublications publications={[]} />
      <ClosingCall />
    </>
  )
}
