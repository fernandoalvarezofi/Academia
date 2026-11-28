'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import type { Route } from 'next'
import { z } from 'zod'
import { assertRole, AuthorizationError } from '@/shared/auth/session'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import { invalidFormState, type FormState } from '@/modules/auth/form-state'

const ids = z.object({ courseId: z.uuid(), quizId: z.uuid() })

const optionalInt = (min: number, max: number, message: string) =>
  z
    .string()
    .trim()
    .transform((value) => (value === '' ? null : Number(value)))
    .refine((value) => value === null || (Number.isInteger(value) && value >= min && value <= max), { error: message })

const settingsSchema = ids.extend({
  title: z.string().trim().min(1, { error: 'Ingresá el título.' }).max(200),
  description: z.string().trim().max(5000).transform((value) => (value === '' ? null : value)),
  passingScore: z.coerce.number().int().min(0, { error: 'Entre 0 y 100.' }).max(100, { error: 'Entre 0 y 100.' }),
  maxAttempts: optionalInt(1, 20, 'Entre 1 y 20, o vacío para ilimitados.'),
  timeLimit: optionalInt(1, 600, 'Entre 1 y 600 minutos, o vacío para sin límite.'),
})

const pointsSchema = z.coerce.number().int().min(1).max(100)
const promptSchema = z.string().trim().min(1).max(2000)

function editorPath(courseId: string, quizId: string) {
  return `/admin/cursos/${courseId}/evaluaciones/${quizId}`
}

async function staffClient() {
  await assertRole(['admin', 'teacher'])
  return createSupabaseServerClient()
}

type StaffClient = Awaited<ReturnType<typeof staffClient>>

async function assertQuestionsEditable(supabase: StaffClient, quizId: string) {
  const { count } = await supabase.from('quiz_attempts').select('id', { count: 'exact', head: true }).eq('quiz_id', quizId)
  if ((count ?? 0) > 0) throw new AuthorizationError('La evaluación ya tiene intentos y sus preguntas no se pueden modificar.')
}

export async function createQuizAction(formData: FormData): Promise<void> {
  const courseId = z.uuid().parse(formData.get('courseId'))
  const title = z.string().trim().min(1).max(200).parse(formData.get('title'))
  const supabase = await staffClient()
  const { data, error } = await supabase.from('quizzes').insert({ course_id: courseId, title }).select('id').single()
  if (error) throw new Error('No se pudo crear la evaluación.')
  revalidatePath(`/admin/cursos/${courseId}`)
  redirect(editorPath(courseId, data.id) as Route)
}

export async function saveQuizSettingsAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const parsed = settingsSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return invalidFormState(parsed.error)
  const { courseId, quizId, title, description, passingScore, maxAttempts, timeLimit } = parsed.data

  try {
    const supabase = await staffClient()
    const { error } = await supabase
      .from('quizzes')
      .update({ title, description, passing_score: passingScore, max_attempts: maxAttempts, time_limit_minutes: timeLimit })
      .eq('id', quizId)
      .eq('course_id', courseId)
    if (error) return { status: 'error', message: 'No se pudieron guardar los cambios.' }
  } catch (error) {
    if (error instanceof AuthorizationError) return { status: 'error', message: error.message }
    throw error
  }

  revalidatePath(editorPath(courseId, quizId))
  return { status: 'success', message: 'Configuración guardada.' }
}

async function insertQuestion(
  courseId: string,
  quizId: string,
  question: { prompt: string; points: number; type: 'multiple_choice' | 'true_false' },
  options: { text: string; is_correct: boolean }[],
) {
  const supabase = await staffClient()
  await assertQuestionsEditable(supabase, quizId)
  const { count } = await supabase.from('quiz_questions').select('id', { count: 'exact', head: true }).eq('quiz_id', quizId)

  const { data, error } = await supabase
    .from('quiz_questions')
    .insert({ quiz_id: quizId, course_id: courseId, position: count ?? 0, ...question })
    .select('id')
    .single()
  if (error) throw new Error('No se pudo agregar la pregunta.')

  const { error: optionsError } = await supabase
    .from('quiz_options')
    .insert(options.map((option, position) => ({ ...option, position, question_id: data.id, course_id: courseId })))
  if (optionsError) {
    await supabase.from('quiz_questions').delete().eq('id', data.id)
    throw new Error('No se pudieron guardar las opciones de la pregunta.')
  }
  revalidatePath(editorPath(courseId, quizId))
}

export async function addMultipleChoiceQuestionAction(formData: FormData): Promise<void> {
  const { courseId, quizId } = ids.parse(Object.fromEntries(formData))
  const prompt = promptSchema.parse(formData.get('prompt'))
  const points = pointsSchema.parse(formData.get('points'))
  const correct = z.coerce.number().int().min(0).max(4).parse(formData.get('correct'))

  const options = [0, 1, 2, 3, 4]
    .map((index) => ({ index, text: String(formData.get(`option_${index}`) ?? '').trim().slice(0, 500) }))
    .filter((option) => option.text !== '')
  if (options.length < 2 || !options.some((option) => option.index === correct)) {
    throw new Error('La pregunta necesita al menos dos opciones y la correcta tiene que tener texto.')
  }

  await insertQuestion(
    courseId,
    quizId,
    { prompt, points, type: 'multiple_choice' },
    options.map((option) => ({ text: option.text, is_correct: option.index === correct })),
  )
}

export async function addTrueFalseQuestionAction(formData: FormData): Promise<void> {
  const { courseId, quizId } = ids.parse(Object.fromEntries(formData))
  const prompt = promptSchema.parse(formData.get('prompt'))
  const points = pointsSchema.parse(formData.get('points'))
  const answer = z.enum(['true', 'false']).parse(formData.get('answer'))

  await insertQuestion(courseId, quizId, { prompt, points, type: 'true_false' }, [
    { text: 'Verdadero', is_correct: answer === 'true' },
    { text: 'Falso', is_correct: answer === 'false' },
  ])
}

export async function deleteQuestionAction(formData: FormData): Promise<void> {
  const { courseId, quizId } = ids.parse(Object.fromEntries(formData))
  const questionId = z.uuid().parse(formData.get('questionId'))
  const supabase = await staffClient()
  await assertQuestionsEditable(supabase, quizId)
  const { error } = await supabase.from('quiz_questions').delete().eq('id', questionId).eq('quiz_id', quizId)
  if (error) throw new Error('No se pudo eliminar la pregunta.')
  revalidatePath(editorPath(courseId, quizId))
}

export async function setQuizStatusAction(formData: FormData): Promise<void> {
  const { courseId, quizId } = ids.parse(Object.fromEntries(formData))
  const status = z.enum(['draft', 'published']).parse(formData.get('status'))
  const supabase = await staffClient()

  if (status === 'published') {
    const { count } = await supabase.from('quiz_questions').select('id', { count: 'exact', head: true }).eq('quiz_id', quizId)
    if (!count) throw new Error('Agregá al menos una pregunta antes de publicar.')
  }

  const { error } = await supabase.from('quizzes').update({ status }).eq('id', quizId).eq('course_id', courseId)
  if (error) throw new Error('No se pudo cambiar el estado de la evaluación.')
  revalidatePath(editorPath(courseId, quizId))
  revalidatePath(`/admin/cursos/${courseId}`)
}
