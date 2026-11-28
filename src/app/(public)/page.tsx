import type { Metadata } from 'next'
import { AcademicOffer } from '@/modules/site/components/academic-offer'
import { CampusBento } from '@/modules/site/components/campus-bento'
import { ClosingCall } from '@/modules/site/components/closing-call'
import { HomeHero } from '@/modules/site/components/home-hero'
import { LatestPublications } from '@/modules/site/components/latest-publications'
import { LiveAndFaculty } from '@/modules/site/components/live-and-faculty'
import { getHomeContent, hasAcademicOffer } from '@/modules/site/home-content'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export const revalidate = 300

export default async function HomePage() {
  const content = await getHomeContent()
  const isAcademicOfferVisible = hasAcademicOffer(content)

  return (
    <>
      <HomeHero
        programs={content.programs}
        isDemo={content.isDemo}
      />
      <CampusBento />
      <AcademicOffer
        offerTypes={content.offerTypes}
        areas={content.areas}
        isDemo={content.isDemo}
      />
      <LiveAndFaculty teachers={content.teachers} isDemo={content.isDemo} />
      <LatestPublications publications={content.publications} isDemo={content.isDemo} />
      <ClosingCall
        hasOpenPrograms={content.programs.some((program) => program.isEnrollmentOpen)}
        hasAcademicOffer={isAcademicOfferVisible}
      />
    </>
  )
}
