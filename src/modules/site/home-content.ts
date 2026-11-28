import 'server-only'

export type ProgramPreview = {
  id: string
  typeLabel: string
  title: string
  durationLabel?: string
  coordinationLabel?: string
  isEnrollmentOpen: boolean
}

export type OfferTypePreview = {
  id: string
  label: string
  programCount: number
}

export type AreaPreview = {
  id: string
  name: string
  programCount: number
}

export type TeacherPreview = {
  id: string
  name: string
  specialty: string
}

export type PublicationPreview = {
  id: string
  typeLabel: string
  title: string
  summary: string
  publishedAt: string
}

export type HomeContent = {
  isDemo: boolean
  programs: ProgramPreview[]
  offerTypes: OfferTypePreview[]
  areas: AreaPreview[]
  teachers: TeacherPreview[]
  publications: PublicationPreview[]
}

const emptyHomeContent: HomeContent = {
  isDemo: false,
  programs: [],
  offerTypes: [],
  areas: [],
  teachers: [],
  publications: [],
}

const demoHomeContent: HomeContent = {
  isDemo: true,
  programs: [
    {
      id: 'demo-programa-a',
      typeLabel: 'Diplomatura',
      title: 'Programa de ejemplo A',
      durationLabel: '6 meses',
      coordinationLabel: 'Coordinación de ejemplo',
      isEnrollmentOpen: true,
    },
    {
      id: 'demo-programa-b',
      typeLabel: 'Especialización',
      title: 'Programa de ejemplo B',
      durationLabel: '9 meses',
      coordinationLabel: 'Coordinación de ejemplo',
      isEnrollmentOpen: true,
    },
    {
      id: 'demo-curso-a',
      typeLabel: 'Curso',
      title: 'Curso de ejemplo',
      durationLabel: '8 semanas',
      coordinationLabel: 'Docente de ejemplo',
      isEnrollmentOpen: true,
    },
    {
      id: 'demo-seminario-a',
      typeLabel: 'Seminario',
      title: 'Seminario de ejemplo',
      durationLabel: '4 clases',
      coordinationLabel: 'Docente de ejemplo',
      isEnrollmentOpen: true,
    },
  ],
  offerTypes: [
    { id: 'demo-tipo-programas', label: 'Diplomaturas y especializaciones', programCount: 2 },
    { id: 'demo-tipo-cursos', label: 'Cursos y seminarios', programCount: 2 },
  ],
  areas: [
    { id: 'demo-area-a', name: 'Área de ejemplo A', programCount: 2 },
    { id: 'demo-area-b', name: 'Área de ejemplo B', programCount: 1 },
    { id: 'demo-area-c', name: 'Área de ejemplo C', programCount: 1 },
  ],
  teachers: [
    { id: 'demo-docente-a', name: 'Docente de ejemplo A', specialty: 'Especialidad de ejemplo' },
    { id: 'demo-docente-b', name: 'Docente de ejemplo B', specialty: 'Especialidad de ejemplo' },
    { id: 'demo-docente-c', name: 'Docente de ejemplo C', specialty: 'Especialidad de ejemplo' },
  ],
  publications: [
    {
      id: 'demo-publicacion-a',
      typeLabel: 'Noticia',
      title: 'Noticia de ejemplo',
      summary: 'Resumen de ejemplo de una noticia institucional publicada desde la administración.',
      publishedAt: '2026-11-20',
    },
    {
      id: 'demo-publicacion-b',
      typeLabel: 'Investigación',
      title: 'Investigación de ejemplo',
      summary: 'Resumen de ejemplo de una investigación publicada desde la administración.',
      publishedAt: '2026-11-12',
    },
    {
      id: 'demo-publicacion-c',
      typeLabel: 'Noticia',
      title: 'Otra noticia de ejemplo',
      summary: 'Resumen de ejemplo de una noticia institucional publicada desde la administración.',
      publishedAt: '2026-11-03',
    },
  ],
}

// Los listados reales llegan con sus tablas en M2; hasta entonces solo existe el contenido de demostración opcional.
export function getHomeContent(): HomeContent {
  return process.env.DEMO_CONTENT_ENABLED === 'true' ? demoHomeContent : emptyHomeContent
}

export function hasAcademicOffer(content: HomeContent) {
  return content.areas.length > 0 || content.offerTypes.length > 0
}
