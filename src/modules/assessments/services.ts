import 'server-only'
import { z } from 'zod'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import type { Tables } from '@/shared/supabase/database.types'

type Attempt = Pick<Tables<'quiz_attempts'>, 'id' | 'attempt_number' | 'status' | 'started_at' | 'submitted_at' | 'score' | 'passed' | 'deadline_at'>

export type StudentQuiz = Pick<Tables<'quizzes'>, 'id' | 'title' | 'description' | 'passing_score' | 'max_attempts' | 'time_limit_minutes'> & {
  attempts: Attempt[]
  bestScore: number | null
  passed: boolean
  openAttemptId: string | null
  attemptsLeft: number | null
}

const attemptColumns = 'id, attempt_number, status, started_at, submitted_at, score, passed, deadline_at'

function summarize(quiz: Omit<StudentQuiz, 'attempts' | 'bestScore' | 'passed' | 'openAttemptId' | 'attemptsLeft'>, attempts: Attempt[]): StudentQuiz {
  const graded = attempts.filter((attempt) => attempt.score !== null)
  return {
    ...quiz,
    attempts,
    bestScore: graded.length ? Math.max(...graded.map((attempt) => attempt.score ?? 0)) : null,
    passed: attempts.some((attempt) => attempt.passed),
    openAttemptId: attempts.find((attempt) => attempt.status === 'in_progress')?.id ?? null,
    attemptsLeft: quiz.max_attempts === null ? null : Math.max(quiz.max_attempts - attempts.length, 0),
  }
}

export async function listStudentQuizzes(courseId: string, studentId: string): Promise<StudentQuiz[]> {
  const supabase = await createSupabaseServerClient()
  const { data: quizzes, error } = await supabase
    .from('quizzes')
    .select('id, title, description, passing_score, max_attempts, time_limit_minutes')
    .eq('course_id', courseId)
    .eq('status', 'published')
    .order('created_at')
  if (error) throw new Error('No se pudieron cargar las evaluaciones.')
  if (!quizzes?.length) return []

  const { data: attempts } = await supabase
    .from('quiz_attempts')
    .select(`quiz_id, ${attemptColumns}`)
    .eq('student_id', studentId)
    .in('quiz_id', quizzes.map((quiz) => quiz.id))
    .order('attempt_number', { ascending: false })

  return quizzes.map((quiz) => summarize(quiz, (attempts ?? []).filter((attempt) => attempt.quiz_id === quiz.id)))
}

export async function getStudentQuiz(courseId: string, quizId: string, studentId: string): Promise<(StudentQuiz & { courseTitle: string }) | null> {
  const supabase = await createSupabaseServerClient()
  const { data: quiz } = await supabase
    .from('quizzes')
    .select('id, title, description, passing_score, max_attempts, time_limit_minutes, courses ( title )')
    .eq('id', quizId)
    .eq('course_id', courseId)
    .eq('status', 'published')
    .maybeSingle()
  if (!quiz) return null

  const { data: attempts } = await supabase
    .from('quiz_attempts')
    .select(attemptColumns)
    .eq('quiz_id', quizId)
    .eq('student_id', studentId)
    .order('attempt_number', { ascending: false })

  const { courses, ...rest } = quiz
  return { ...summarize(rest, attempts ?? []), courseTitle: courses?.title ?? '' }
}

const attemptViewSchema = z.object({
  status: z.enum(['in_progress', 'submitted', 'expired']),
  deadline_at: z.string().nullable(),
  score: z.number().nullable(),
  passed: z.boolean().nullable(),
  questions: z.array(
    z.object({
      id: z.uuid(),
      prompt: z.string(),
      type: z.enum(['multiple_choice', 'true_false']),
      selected: z.uuid().nullable(),
      options: z.array(z.object({ id: z.uuid(), text: z.string() })).nullable(),
    }),
  ),
})

export type AttemptView = z.infer<typeof attemptViewSchema>

export async function getAttemptView(attemptId: string): Promise<AttemptView | null> {
  const supabase = await createSupabaseServerClient()
  const { data, error } = await supabase.rpc('get_attempt_questions', { p_attempt_id: attemptId })
  if (error) return null
  return attemptViewSchema.parse(data)
}
