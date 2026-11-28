import type { Metadata } from 'next'
import { AreasIndex } from '@/modules/site/components/areas-index'
import { CampusShowcase } from '@/modules/site/components/campus-showcase'
import { CertificatesShowcase } from '@/modules/site/components/certificates-showcase'
import { ClassesShowcase } from '@/modules/site/components/classes-showcase'
import { ClosingCall } from '@/modules/site/components/closing-call'
import { FacultyPreview } from '@/modules/site/components/faculty-preview'
import { HomeHero } from '@/modules/site/components/home-hero'
import { LatestPublications } from '@/modules/site/components/latest-publications'
import { PlatformEnvironments } from '@/modules/site/components/platform-environments'
import { ProgramOffer } from '@/modules/site/components/program-offer'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

// Áreas, programas, docentes y publicaciones llegan con sus tablas en M1/M2; hasta entonces esas secciones no se renderizan.
export default function HomePage() {
  return (
    <>
      <HomeHero openPrograms={[]} />
      <AreasIndex areas={[]} />
      <ProgramOffer programs={[]} />
      <PlatformEnvironments />
      <CampusShowcase />
      <ClassesShowcase />
      <CertificatesShowcase />
      <FacultyPreview teachers={[]} />
      <LatestPublications publications={[]} />
      <ClosingCall />
    </>
  )
}
