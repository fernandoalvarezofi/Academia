-- Temario público de los cursos de un programa publicado: solo títulos, tipos, posiciones y
-- duraciones de módulos y lecciones publicadas. Nunca expone videos, materiales ni enlaces.
create function public.public_program_outline(p_program_id uuid)
returns table (
  course_id uuid,
  module_id uuid,
  module_title text,
  module_position integer,
  lesson_title text,
  lesson_type public.lesson_type,
  lesson_position integer,
  duration_seconds integer
)
language sql
stable
security definer
set search_path = ''
as $$
  select c.id, m.id, m.title, m.position, l.title, l.type, l.position, l.video_duration_seconds
  from public.programs p
  join public.program_courses pc on pc.program_id = p.id
  join public.courses c on c.id = pc.course_id and c.status = 'published'
  join public.course_modules m on m.course_id = c.id
  join public.lessons l on l.module_id = m.id and l.status = 'published'
  where p.id = p_program_id and p.status = 'published'
  order by pc.position, m.position, l.position;
$$;

create function public.public_program_teachers(p_program_id uuid)
returns table (slug text, display_name text, headline text, photo_path text)
language sql
stable
security definer
set search_path = ''
as $$
  select distinct tp.slug, tp.display_name, tp.headline, tp.photo_path
  from public.programs p
  join public.program_courses pc on pc.program_id = p.id
  join public.courses c on c.id = pc.course_id and c.status = 'published'
  join public.course_teachers ct on ct.course_id = c.id
  join public.teacher_profiles tp on tp.profile_id = ct.teacher_id and tp.is_public
  where p.id = p_program_id and p.status = 'published';
$$;

revoke execute on function public.public_program_outline(uuid) from public;
revoke execute on function public.public_program_teachers(uuid) from public;
grant execute on function public.public_program_outline(uuid) to anon, authenticated;
grant execute on function public.public_program_teachers(uuid) to anon, authenticated;
