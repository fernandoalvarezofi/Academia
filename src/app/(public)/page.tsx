import type { Metadata } from 'next'
import { getServerEnv } from '@/shared/config/server-env'
import { Reveal } from '@/shared/ui/reveal'
import { GoogleSignIn } from '@/modules/auth/components/google-sign-in'
import { HomeHero } from '@/modules/site/components/home-hero'
import { HomePathSection } from '@/modules/site/components/home-path'
import { GoalsSection, LearningPathSection } from '@/modules/site/components/home-sections'
import {
  CertificateHighlight,
  MissionBand,
  ProgramsMosaic,
} from '@/modules/site/components/home-showcase'
import { LatestPublications } from '@/modules/site/components/latest-publications'
import { NewsBand } from '@/modules/site/components/news-band'
import { CliclexBanner } from '@/modules/site/components/cliclex-banner'
import { NewsletterSection } from '@/modules/newsletter/components/newsletter-cluster'
import { getHomeContent } from '@/modules/site/home-content'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export const revalidate = 300

export default async function HomePage() {
  const content = await getHomeContent()
  const env = getServerEnv()

  return (
    <>
      <HomeHero
        registrationEnabled={env.REGISTRATION_ENABLED}
        signInSlot={
          env.GOOGLE_AUTH_ENABLED ? (
            <GoogleSignIn next="/campus" label="Continuar con Google" />
          ) : undefined
        }
      />
      <Reveal>
        <HomePathSection />
      </Reveal>
      <Reveal>
        <LearningPathSection />
      </Reveal>
      <Reveal>
        <CertificateHighlight />
      </Reveal>
      <Reveal>
        <ProgramsMosaic />
      </Reveal>
      <Reveal>
        <CliclexBanner />
      </Reveal>
      <Reveal>
        <MissionBand />
      </Reveal>
      <Reveal>
        <GoalsSection registrationEnabled={env.REGISTRATION_ENABLED} />
      </Reveal>
      <Reveal>
        <NewsBand />
      </Reveal>
      <Reveal>
        <LatestPublications publications={content.publications} isDemo={content.isDemo} />
      </Reveal>
      <Reveal>
        <NewsletterSection />
      </Reveal>
    </>
  )
}
