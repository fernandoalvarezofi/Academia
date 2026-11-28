import type { Route } from 'next'

export type NavigationItem = {
  label: string
  href: Route
}

export type NavigationColumn = {
  title: string
  items: NavigationItem[]
}

export const headerNavigation: NavigationItem[] = [
  { label: 'Programas', href: '/programas' },
  { label: 'Docentes', href: '/docentes' },
  { label: 'Autoridades', href: '/autoridades' },
  { label: 'Convenios', href: '/convenios-y-certificaciones' },
  { label: 'Noticias', href: '/noticias' },
]

export const enrollmentLink: NavigationItem = { label: 'Inscripciones', href: '/inscripciones' }

export const signInLink: NavigationItem = { label: 'Ingresar', href: '/ingresar' }

export const footerColumns: NavigationColumn[] = [
  {
    title: 'Formación',
    items: [
      { label: 'Programas académicos', href: '/programas' },
      { label: 'Diplomaturas', href: '/programas?tipo=diplomaturas' as Route },
      { label: 'Especializaciones', href: '/programas?tipo=especializaciones' as Route },
      { label: 'Cursos y seminarios', href: '/programas?tipo=cursos' as Route },
      enrollmentLink,
    ],
  },
  {
    title: 'Institución',
    items: [
      { label: 'Cuerpo docente', href: '/docentes' },
      { label: 'Autoridades académicas', href: '/autoridades' },
      { label: 'Convenios y certificaciones', href: '/convenios-y-certificaciones' },
      { label: 'Validar un certificado', href: '/certificados' },
    ],
  },
  {
    title: 'Novedades',
    items: [
      { label: 'Noticias', href: '/noticias' },
      { label: 'Investigaciones', href: '/investigaciones' },
      signInLink,
    ],
  },
]
