import 'server-only'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import type { Tables } from '@/shared/supabase/database.types'

export type QuizSummary = Pick<Tables<'quizzes'>, 'id' | 'title' | 'status' | 'passing_score'> & {
  questionCount: number
}

export type EditorQuestion = Pick<Tables<'quiz_questions'>, 'id' | 'prompt' | 'type' | 'points'> & {
  options: Pick<Tables<'quiz_options'>, 'id' | 'text' | 'is_correct'>[]
}

export type QuizEditor = {
  quiz: Tables<'quizzes'>
  questions: EditorQuestion[]
  attemptCount: number
}

export async function listCourseQuizzes(courseId: string): Promise<QuizSummary[]> {
  const supabase = await createSupabaseServerClient()
  const { data, error } = await supabase
    .from('quizzes')
    .select('id, title, status, passing_score, quiz_questions ( count )')
    .eq('course_id', courseId)
    .order('created_at')
  if (error) throw new Error('No se pudieron cargar las evaluaciones.')
  return (data ?? []).map(({ quiz_questions, ...quiz }) => ({
    ...quiz,
    questionCount: quiz_questions[0]?.count ?? 0,
  }))
}

export async function getQuizEditor(courseId: string, quizId: string): Promise<QuizEditor | null> {
  const supabase = await createSupabaseServerClient()
  const { data: quiz } = await supabase.from('quizzes').select('*').eq('id', quizId).eq('course_id', courseId).maybeSingle()
  if (!quiz) return null

  const [{ data: questions, error }, { count }] = await Promise.all([
    supabase
      .from('quiz_questions')
      .select('id, prompt, type, points, position, quiz_options ( id, text, is_correct, position )')
      .eq('quiz_id', quizId)
      .order('position'),
    supabase.from('quiz_attempts').select('id', { count: 'exact', head: true }).eq('quiz_id', quizId),
  ])
  if (error) throw new Error('No se pudieron cargar las preguntas.')

  return {
    quiz,
    attemptCount: count ?? 0,
    questions: (questions ?? []).map(({ quiz_options, ...question }) => ({
      id: question.id,
      prompt: question.prompt,
      type: question.type,
      points: question.points,
      options: [...quiz_options].sort((a, b) => a.position - b.position).map(({ id, text, is_correct }) => ({ id, text, is_correct })),
    })),
  }
}
