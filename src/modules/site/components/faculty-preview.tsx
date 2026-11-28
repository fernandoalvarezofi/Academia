import Image from 'next/image'
import Link from 'next/link'
import type { Route } from 'next'
import { Container } from '@/shared/ui/container'
import { SectionIntro } from '@/shared/ui/section-intro'

export type TeacherPreview = {
  id: string
  name: string
  specialty?: string
  href: Route
  photoUrl?: string
}

const MAX_TEACHERS = 4

function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join('')
}

export function FacultyPreview({ teachers }: { teachers: TeacherPreview[] }) {
  if (teachers.length === 0) return null

  return (
    <section aria-labelledby="docentes-titulo" className="py-16 md:py-24">
      <Container>
        <SectionIntro
          overline="Docentes"
          titleId="docentes-titulo"
          title="Cuerpo docente"
          className="border-b border-line pb-8"
        />
        <ul className="mt-8 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {teachers.slice(0, MAX_TEACHERS).map((teacher) => (
            <li key={teacher.id} className="group relative">
              <div className="relative aspect-square overflow-hidden rounded-lg bg-raised">
                {teacher.photoUrl ? (
                  <Image
                    src={teacher.photoUrl}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 260px, 50vw"
                    className="object-cover grayscale transition duration-300 ease-out-quint group-hover:grayscale-0 motion-reduce:grayscale-0"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex size-full items-center justify-center text-h2 text-fg-secondary"
                  >
                    {initialsOf(teacher.name)}
                  </span>
                )}
              </div>
              <h3 className="mt-4 text-h4">
                <Link
                  href={teacher.href}
                  className="group-hover:underline after:absolute after:inset-0"
                >
                  {teacher.name}
                </Link>
              </h3>
              {teacher.specialty && (
                <p className="mt-1 text-body-sm text-fg-secondary">{teacher.specialty}</p>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
