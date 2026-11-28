import type { Route } from 'next'
import { homeSectionIds, type HomeSectionId } from './content'
import { hasAcademicOffer, type HomeContent } from './home-content'

export type NavigationItem = {
  label: string
  href: Route
}

export type NavigationColumn = {
  title: string
  items: NavigationItem[]
}

function sectionLink(label: string, sectionId: HomeSectionId, isAvailable = true) {
  return isAvailable ? [{ label, href: `/#${sectionId}` as Route }] : []
}

export function getHeaderNavigation(content: HomeContent): NavigationItem[] {
  return [
    ...sectionLink('Oferta académica', homeSectionIds.offer, hasAcademicOffer(content)),
    ...sectionLink('Campus', homeSectionIds.campus),
    ...sectionLink('Clases en vivo', homeSectionIds.live),
    ...sectionLink('Noticias', homeSectionIds.news, content.publications.length > 0),
  ]
}

export const enrollmentLink: NavigationItem = {
  label: 'Inscripciones',
  href: `/#${homeSectionIds.enrollment}` as Route,
}

export function getFooterColumns(content: HomeContent): NavigationColumn[] {
  return [
    {
      title: 'Formación',
      items: [
        ...sectionLink(
          'Inscripciones abiertas',
          homeSectionIds.openPrograms,
          content.programs.length > 0,
        ),
        ...sectionLink('Oferta académica', homeSectionIds.offer, hasAcademicOffer(content)),
        enrollmentLink,
      ],
    },
    {
      title: 'Plataforma',
      items: [
        ...sectionLink('Campus', homeSectionIds.campus),
        ...sectionLink('Clases en vivo y docentes', homeSectionIds.live),
        ...sectionLink(
          'Noticias e investigaciones',
          homeSectionIds.news,
          content.publications.length > 0,
        ),
      ],
    },
  ]
}
