import { NextResponse } from 'next/server'
import { z } from 'zod'
import { assertRole, AuthorizationError } from '@/shared/auth/session'
import { courseReportCsv, getCourseReport } from '@/modules/reports/course-report'
import { slugify } from '@/modules/institutional/slug'

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!z.uuid().safeParse(id).success) return new NextResponse('No encontrado', { status: 404 })

  try {
    await assertRole(['admin', 'teacher'])
  } catch (error) {
    if (error instanceof AuthorizationError) return new NextResponse('No autorizado', { status: 403 })
    throw error
  }

  const report = await getCourseReport(id)
  if (!report) return new NextResponse('No encontrado', { status: 404 })

  const fileName = `alumnos-${slugify(report.courseTitle) || 'curso'}-${new Date().toISOString().slice(0, 10)}.csv`
  return new NextResponse(courseReportCsv(report), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${fileName}"`,
      'Cache-Control': 'private, no-store',
    },
  })
}
