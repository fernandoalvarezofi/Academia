create type public.grade_component_kind as enum ('quiz', 'manual', 'attendance');
create type public.attendance_status as enum ('present', 'absent', 'excused');
create type public.grade_condition as enum ('approved', 'failed', 'absent');

create table public.course_grading (
  course_id uuid primary key references public.courses (id) on delete cascade,
  scale_min numeric(6, 2) not null default 1,
  scale_max numeric(6, 2) not null default 10,
  passing_grade numeric(6, 2) not null default 6,
  decimals smallint not null default 0 check (decimals between 0 and 2),
  min_attendance_percent smallint check (min_attendance_percent between 1 and 100),
  updated_by uuid references public.profiles (id) on delete set null,
  updated_at timestamptz not null default now(),
  constraint course_grading_scale check (scale_max > scale_min and scale_min >= 0 and scale_max <= 1000),
  constraint course_grading_passing check (passing_grade > scale_min and passing_grade <= scale_max)
);
create index course_grading_updated_by_idx on public.course_grading (updated_by);
create trigger course_grading_set_updated_at before update on public.course_grading
  for each row execute function public.set_updated_at();

create table public.grade_components (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.course_grading (course_id) on delete restrict,
  title text not null check (char_length(title) between 1 and 120),
  kind public.grade_component_kind not null,
  quiz_id uuid,
  weight numeric(5, 2) not null check (weight > 0 and weight <= 100),
  required boolean not null default false,
  position integer not null default 0 check (position >= 0),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, course_id),
  unique (course_id, quiz_id),
  foreign key (quiz_id, course_id) references public.quizzes (id, course_id) on delete restrict,
  constraint grade_components_quiz_fields check ((kind = 'quiz') = (quiz_id is not null))
);
create unique index grade_components_one_attendance_uidx
  on public.grade_components (course_id) where kind = 'attendance';
create index grade_components_course_idx on public.grade_components (course_id, position);
create index grade_components_quiz_idx on public.grade_components (quiz_id, course_id);
create trigger grade_components_set_updated_at before update on public.grade_components
  for each row execute function public.set_updated_at();

create table public.component_grades (
  component_id uuid not null,
  course_id uuid not null,
  student_id uuid not null references public.profiles (id) on delete restrict,
  percent numeric(7, 4) not null check (percent between 0 and 100),
  feedback text check (char_length(feedback) <= 2000),
  graded_by uuid references public.profiles (id) on delete set null,
  graded_at timestamptz not null default now(),
  primary key (component_id, student_id),
  foreign key (component_id, course_id) references public.grade_components (id, course_id) on delete restrict
);
create index component_grades_student_idx on public.component_grades (student_id, course_id);
create index component_grades_course_idx on public.component_grades (component_id, course_id);
create index component_grades_graded_by_idx on public.component_grades (graded_by);

create table public.lesson_attendance (
  lesson_id uuid not null,
  course_id uuid not null,
  student_id uuid not null references public.profiles (id) on delete restrict,
  status public.attendance_status not null,
  joined_at timestamptz,
  recorded_by uuid references public.profiles (id) on delete set null,
  updated_at timestamptz not null default now(),
  primary key (lesson_id, student_id),
  foreign key (lesson_id, course_id) references public.lessons (id, course_id) on delete restrict
);
create index lesson_attendance_course_idx on public.lesson_attendance (course_id, student_id);
create index lesson_attendance_lesson_idx on public.lesson_attendance (lesson_id, course_id);
create index lesson_attendance_student_idx on public.lesson_attendance (student_id);
create index lesson_attendance_recorded_by_idx on public.lesson_attendance (recorded_by);

create table public.grade_records (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses (id) on delete restrict,
  number integer not null check (number > 0),
  scale_min numeric(6, 2) not null,
  scale_max numeric(6, 2) not null,
  passing_grade numeric(6, 2) not null,
  decimals smallint not null,
  closed_by uuid references public.profiles (id) on delete set null,
  closed_at timestamptz not null default now(),
  unique (id, course_id),
  unique (course_id, number)
);
create index grade_records_closed_by_idx on public.grade_records (closed_by);

create table public.grade_record_lines (
  record_id uuid not null,
  course_id uuid not null,
  student_id uuid not null references public.profiles (id) on delete restrict,
  final_grade numeric(6, 2),
  condition public.grade_condition not null,
  attendance_percent numeric(5, 2),
  detail jsonb not null default '[]'::jsonb,
  corrected_at timestamptz,
  primary key (record_id, student_id),
  foreign key (record_id, course_id) references public.grade_records (id, course_id) on delete restrict,
  constraint grade_record_lines_grade check ((condition = 'absent') = (final_grade is null))
);
create index grade_record_lines_student_idx on public.grade_record_lines (student_id, course_id);
create index grade_record_lines_course_idx on public.grade_record_lines (course_id);

create table public.grade_corrections (
  id uuid primary key default gen_random_uuid(),
  record_id uuid not null,
  course_id uuid not null,
  student_id uuid not null,
  previous_grade numeric(6, 2),
  previous_condition public.grade_condition not null,
  new_grade numeric(6, 2),
  new_condition public.grade_condition not null,
  reason text not null check (char_length(reason) between 10 and 1000),
  status public.request_status not null default 'pending',
  requested_by uuid not null references public.profiles (id) on delete restrict,
  requested_at timestamptz not null default now(),
  reviewed_by uuid references public.profiles (id) on delete set null,
  reviewed_at timestamptz,
  review_note text check (char_length(review_note) <= 1000),
  foreign key (record_id, student_id) references public.grade_record_lines (record_id, student_id) on delete restrict,
  constraint grade_corrections_grade check ((new_condition = 'absent') = (new_grade is null)),
  constraint grade_corrections_reviewed_fields
    check (status not in ('approved', 'rejected') or reviewed_at is not null),
  constraint grade_corrections_not_self_reviewed check (reviewed_by is null or reviewed_by <> requested_by)
);
create unique index grade_corrections_one_pending_uidx
  on public.grade_corrections (record_id, student_id) where status = 'pending';
create index grade_corrections_status_idx on public.grade_corrections (status, requested_at);
create index grade_corrections_course_idx on public.grade_corrections (course_id);
create index grade_corrections_student_idx on public.grade_corrections (student_id);
create index grade_corrections_requested_by_idx on public.grade_corrections (requested_by);
create index grade_corrections_reviewed_by_idx on public.grade_corrections (reviewed_by);

create table public.course_prerequisites (
  course_id uuid not null references public.courses (id) on delete cascade,
  required_course_id uuid not null references public.courses (id) on delete restrict,
  created_at timestamptz not null default now(),
  primary key (course_id, required_course_id),
  constraint course_prerequisites_distinct check (course_id <> required_course_id)
);
create index course_prerequisites_required_idx on public.course_prerequisites (required_course_id);

create function public.guard_prerequisite_cycle()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if exists (
    with recursive chain (course_id) as (
      select new.required_course_id
      union
      select cp.required_course_id from public.course_prerequisites cp
      join chain on cp.course_id = chain.course_id
    )
    select 1 from chain where course_id = new.course_id
  ) then
    raise exception 'prerequisite cycle' using errcode = '23514';
  end if;
  return new;
end;
$$;

create trigger course_prerequisites_guard_cycle before insert or update on public.course_prerequisites
  for each row execute function public.guard_prerequisite_cycle();

create table public.transcripts (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  student_id uuid not null references public.profiles (id) on delete restrict,
  student_name text not null,
  content jsonb not null,
  issued_at timestamptz not null default now()
);
create index transcripts_student_idx on public.transcripts (student_id, issued_at desc);

create function private.missing_prerequisites(p_course_id uuid, p_student_id uuid)
returns setof uuid
language sql
stable
security definer
set search_path = ''
as $$
  select cp.required_course_id
  from public.course_prerequisites cp
  where cp.course_id = p_course_id
    and not exists (
      select 1 from public.certificates c
      where c.course_id = cp.required_course_id and c.student_id = p_student_id
    );
$$;

-- La inscripción activa solo habilita el contenido cuando el alumno ya aprobó las correlativas
-- del curso: así el bloqueo alcanza a lecciones, materiales, cuestionarios, Storage y mensajería.
create or replace function private.is_enrolled(p_course_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.enrollments e
    join public.profiles p on p.id = e.student_id
    where e.course_id = p_course_id
      and e.student_id = auth.uid()
      and e.status = 'active'
      and p.is_active
  )
  and not exists (select 1 from private.missing_prerequisites(p_course_id, auth.uid()));
$$;

create function private.to_scale(p_percent numeric, p_min numeric, p_max numeric, p_decimals smallint)
returns numeric
language sql
immutable
set search_path = ''
as $$
  select case when p_percent is null then null
    else round(p_min + (p_percent / 100) * (p_max - p_min), p_decimals) end;
$$;

create function private.grade_lines(p_course_id uuid, p_published_only boolean)
returns table (
  student_id uuid,
  components jsonb,
  attendance_percent numeric,
  final_grade numeric,
  condition public.grade_condition
)
language sql
stable
security definer
set search_path = ''
as $$
  with grading as (
    select * from public.course_grading where course_id = p_course_id
  ),
  comps as (
    select c.* from public.grade_components c
    where c.course_id = p_course_id
      and (not p_published_only or c.kind <> 'manual' or c.published_at is not null)
  ),
  students as (
    select e.student_id from public.enrollments e
    where e.course_id = p_course_id and e.status = 'active'
  ),
  live as (
    select l.id from public.lessons l
    where l.course_id = p_course_id and l.type = 'live_session' and l.status = 'published'
      and l.scheduled_at is not null and l.scheduled_at <= now()
  ),
  attendance as (
    select s.student_id,
      case when (select count(*) from live) = 0 then null
        else round(100.0 * count(a.lesson_id) / (select count(*) from live), 2) end as percent
    from students s
    left join public.lesson_attendance a
      on a.student_id = s.student_id
      and a.status in ('present', 'excused')
      and a.lesson_id in (select id from live)
    group by s.student_id
  ),
  vals as (
    select s.student_id, c.id, c.title, c.kind, c.weight, c.required, c.position,
      case c.kind
        when 'quiz' then (
          select max(qa.score)::numeric from public.quiz_attempts qa
          where qa.quiz_id = c.quiz_id and qa.student_id = s.student_id and qa.score is not null
        )
        when 'manual' then (
          select cg.percent from public.component_grades cg
          where cg.component_id = c.id and cg.student_id = s.student_id
        )
        else att.percent
      end as percent
    from students s
    cross join comps c
    left join attendance att on att.student_id = s.student_id
  ),
  totals as (
    select v.student_id,
      jsonb_agg(jsonb_build_object(
        'id', v.id, 'title', v.title, 'kind', v.kind, 'weight', v.weight, 'required', v.required,
        'percent', v.percent,
        'grade', private.to_scale(v.percent, g.scale_min, g.scale_max, g.decimals)
      ) order by v.position, v.title) as components,
      bool_or(v.kind <> 'attendance' and v.percent is not null) as graded,
      sum(coalesce(v.percent, 0) * v.weight) / nullif(sum(v.weight), 0) as final_percent,
      bool_or(v.required and coalesce(
        private.to_scale(v.percent, g.scale_min, g.scale_max, g.decimals), g.scale_min
      ) < g.passing_grade) as failed_required
    from vals v cross join grading g
    group by v.student_id
  )
  select s.student_id,
    coalesce(t.components, '[]'::jsonb),
    att.percent,
    case when coalesce(t.graded, false)
      then private.to_scale(t.final_percent, g.scale_min, g.scale_max, g.decimals) end,
    case
      when not coalesce(t.graded, false) then 'absent'
      when g.min_attendance_percent is not null and att.percent is not null
        and att.percent < g.min_attendance_percent then 'failed'
      when coalesce(t.failed_required, false) then 'failed'
      when private.to_scale(t.final_percent, g.scale_min, g.scale_max, g.decimals) >= g.passing_grade
        then 'approved'
      else 'failed'
    end::public.grade_condition
  from students s
  cross join grading g
  left join totals t on t.student_id = s.student_id
  left join attendance att on att.student_id = s.student_id;
$$;

create function private.grant_certificate(p_course_id uuid, p_student_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_code text;
begin
  v_code := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 16));
  v_code := substr(v_code, 1, 4) || '-' || substr(v_code, 5, 4) || '-' || substr(v_code, 9, 4) || '-' || substr(v_code, 13, 4);

  insert into public.certificates (code, student_id, course_id, student_name, course_title, course_hours)
  select v_code, p.id, c.id, p.full_name, c.title, c.hours
  from public.profiles p, public.courses c
  where p.id = p_student_id and c.id = p_course_id
  on conflict (student_id, course_id) do nothing;

  if found then
    update public.enrollments set completed_at = coalesce(completed_at, now())
      where course_id = p_course_id and student_id = p_student_id;
    update public.program_enrollments pe set completed_at = now()
      where pe.student_id = p_student_id and pe.status = 'active' and pe.completed_at is null
        and not exists (
          select 1 from public.program_courses pc
          left join public.enrollments e on e.course_id = pc.course_id and e.student_id = p_student_id
          where pc.program_id = pe.program_id and e.completed_at is null
        );
    perform public.write_audit('certificate.issued', 'certificate', v_code,
      jsonb_build_object('course_id', p_course_id, 'student_id', p_student_id));
  end if;
end;
$$;

-- En los cursos con sistema de notas el certificado se emite al cerrar el acta (o al aprobarse
-- una corrección), no por completar lecciones o cuestionarios.
create or replace function public.issue_certificate_if_eligible(p_course_id uuid, p_student_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_quizzes integer;
  v_eligible boolean;
begin
  if exists (select 1 from public.course_grading where course_id = p_course_id) then
    return;
  end if;
  if exists (select 1 from public.certificates where course_id = p_course_id and student_id = p_student_id) then
    return;
  end if;
  if not exists (select 1 from public.enrollments where course_id = p_course_id and student_id = p_student_id and status = 'active') then
    return;
  end if;

  select count(*) into v_quizzes from public.quizzes where course_id = p_course_id and status = 'published';
  if v_quizzes > 0 then
    select bool_and(exists (
      select 1 from public.quiz_attempts a where a.quiz_id = q.id and a.student_id = p_student_id and a.passed
    )) into v_eligible
    from public.quizzes q where q.course_id = p_course_id and q.status = 'published';
  else
    select count(*) > 0 and bool_and(lp.completed_at is not null) into v_eligible
    from public.lessons l
    left join public.lesson_progress lp on lp.lesson_id = l.id and lp.student_id = p_student_id
    where l.course_id = p_course_id and l.status = 'published';
  end if;
  if coalesce(v_eligible, false) then
    perform private.grant_certificate(p_course_id, p_student_id);
  end if;
end;
$$;

create function public.get_gradebook(p_course_id uuid)
returns table (
  student_id uuid,
  full_name text,
  email text,
  components jsonb,
  attendance_percent numeric,
  final_grade numeric,
  condition public.grade_condition,
  closed_grade numeric,
  closed_condition public.grade_condition,
  record_number integer
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not (private.is_admin() or private.is_teacher_of(p_course_id)) then
    raise exception 'course not accessible' using errcode = '42501';
  end if;
  return query
    select gl.student_id, p.full_name, p.email, gl.components, gl.attendance_percent,
      gl.final_grade, gl.condition, last.final_grade, last.condition, last.number
    from private.grade_lines(p_course_id, false) gl
    join public.profiles p on p.id = gl.student_id
    left join lateral (
      select l.final_grade, l.condition, r.number
      from public.grade_record_lines l
      join public.grade_records r on r.id = l.record_id
      where l.course_id = p_course_id and l.student_id = gl.student_id
      order by r.number desc limit 1
    ) last on true
    order by p.full_name;
end;
$$;

create function public.get_my_course_grades()
returns table (
  course_id uuid,
  course_title text,
  scale_min numeric,
  scale_max numeric,
  passing_grade numeric,
  min_attendance_percent smallint,
  components jsonb,
  attendance_percent numeric,
  provisional_grade numeric,
  provisional_condition public.grade_condition,
  final_grade numeric,
  final_condition public.grade_condition,
  record_number integer,
  closed_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_student uuid := auth.uid();
begin
  if v_student is null then
    raise exception 'authentication required' using errcode = '42501';
  end if;
  return query
    select g.course_id, c.title, g.scale_min, g.scale_max, g.passing_grade, g.min_attendance_percent,
      gl.components, gl.attendance_percent, gl.final_grade, gl.condition,
      last.final_grade, last.condition, last.number, last.closed_at
    from public.enrollments e
    join public.course_grading g on g.course_id = e.course_id
    join public.courses c on c.id = e.course_id and c.status = 'published'
    join lateral private.grade_lines(e.course_id, true) gl on gl.student_id = v_student
    left join lateral (
      select l.final_grade, l.condition, r.number, r.closed_at
      from public.grade_record_lines l
      join public.grade_records r on r.id = l.record_id
      where l.course_id = e.course_id and l.student_id = v_student
      order by r.number desc limit 1
    ) last on true
    where e.student_id = v_student and e.status = 'active'
    order by c.title;
end;
$$;

create function public.set_manual_grade(
  p_component_id uuid,
  p_student_id uuid,
  p_grade numeric,
  p_feedback text default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_component public.grade_components%rowtype;
  v_grading public.course_grading%rowtype;
begin
  select * into v_component from public.grade_components where id = p_component_id and kind = 'manual';
  if not found or not private.can_manage_course(v_component.course_id) then
    raise exception 'component not accessible' using errcode = '42501';
  end if;
  if not exists (
    select 1 from public.enrollments
    where course_id = v_component.course_id and student_id = p_student_id and status = 'active'
  ) then
    raise exception 'student not enrolled' using errcode = 'P0002';
  end if;
  if exists (
    select 1 from public.grade_record_lines
    where course_id = v_component.course_id and student_id = p_student_id and condition = 'approved'
  ) then
    raise exception 'grade already closed' using errcode = '55000';
  end if;
  if p_feedback is not null and char_length(p_feedback) > 2000 then
    raise exception 'feedback too long' using errcode = '22023';
  end if;

  if p_grade is null then
    delete from public.component_grades where component_id = p_component_id and student_id = p_student_id;
    return;
  end if;

  select * into v_grading from public.course_grading where course_id = v_component.course_id;
  if p_grade < v_grading.scale_min or p_grade > v_grading.scale_max then
    raise exception 'grade out of scale' using errcode = '22023';
  end if;

  insert into public.component_grades (component_id, course_id, student_id, percent, feedback, graded_by)
  values (p_component_id, v_component.course_id, p_student_id,
    (p_grade - v_grading.scale_min) * 100 / (v_grading.scale_max - v_grading.scale_min),
    nullif(btrim(p_feedback), ''), auth.uid())
  on conflict (component_id, student_id) do update
    set percent = excluded.percent, feedback = excluded.feedback,
        graded_by = excluded.graded_by, graded_at = now();
end;
$$;

create function public.record_live_attendance(p_lesson_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_lesson public.lessons%rowtype;
begin
  select * into v_lesson from public.lessons
    where id = p_lesson_id and type = 'live_session' and status = 'published';
  if not found or not private.is_course_published(v_lesson.course_id) or not private.is_enrolled(v_lesson.course_id) then
    raise exception 'lesson not accessible' using errcode = '42501';
  end if;
  if v_lesson.scheduled_at is null
     or now() < v_lesson.scheduled_at - interval '15 minutes'
     or now() > v_lesson.scheduled_at + interval '180 minutes' then
    return;
  end if;

  insert into public.lesson_attendance (lesson_id, course_id, student_id, status, joined_at)
  values (p_lesson_id, v_lesson.course_id, auth.uid(), 'present', now())
  on conflict (lesson_id, student_id) do update
    set joined_at = coalesce(public.lesson_attendance.joined_at, now())
    where public.lesson_attendance.recorded_by is null;
end;
$$;

create function public.set_attendance(p_lesson_id uuid, p_student_id uuid, p_status public.attendance_status)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_course uuid;
begin
  select course_id into v_course from public.lessons where id = p_lesson_id and type = 'live_session';
  if v_course is null or not private.can_manage_course(v_course) then
    raise exception 'lesson not accessible' using errcode = '42501';
  end if;
  if not exists (
    select 1 from public.enrollments where course_id = v_course and student_id = p_student_id and status = 'active'
  ) then
    raise exception 'student not enrolled' using errcode = 'P0002';
  end if;

  insert into public.lesson_attendance (lesson_id, course_id, student_id, status, recorded_by)
  values (p_lesson_id, v_course, p_student_id, p_status, auth.uid())
  on conflict (lesson_id, student_id) do update
    set status = excluded.status, recorded_by = excluded.recorded_by, updated_at = now();
end;
$$;

create function public.close_grade_record(p_course_id uuid)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_grading public.course_grading%rowtype;
  v_record uuid;
  v_number integer;
  v_line record;
begin
  if not private.can_manage_course(p_course_id) then
    raise exception 'course not accessible' using errcode = '42501';
  end if;
  select * into v_grading from public.course_grading where course_id = p_course_id;
  if not found then
    raise exception 'grading not configured' using errcode = 'P0002';
  end if;
  if not exists (select 1 from public.grade_components where course_id = p_course_id) then
    raise exception 'no grade components' using errcode = '22023';
  end if;

  perform pg_advisory_xact_lock(hashtextextended('grade_record:' || p_course_id::text, 0));
  select coalesce(max(number), 0) + 1 into v_number from public.grade_records where course_id = p_course_id;

  insert into public.grade_records (course_id, number, scale_min, scale_max, passing_grade, decimals, closed_by)
  values (p_course_id, v_number, v_grading.scale_min, v_grading.scale_max, v_grading.passing_grade,
    v_grading.decimals, auth.uid())
  returning id into v_record;

  for v_line in
    select gl.* from private.grade_lines(p_course_id, false) gl
    where not exists (
      select 1 from public.grade_record_lines l
      where l.course_id = p_course_id and l.student_id = gl.student_id and l.condition = 'approved'
    )
  loop
    insert into public.grade_record_lines
      (record_id, course_id, student_id, final_grade, condition, attendance_percent, detail)
    values (v_record, p_course_id, v_line.student_id,
      case when v_line.condition = 'absent' then null else v_line.final_grade end,
      v_line.condition, v_line.attendance_percent, v_line.components);
    if v_line.condition = 'approved' then
      perform private.grant_certificate(p_course_id, v_line.student_id);
    end if;
  end loop;

  if not exists (select 1 from public.grade_record_lines where record_id = v_record) then
    raise exception 'no students to close' using errcode = '22023';
  end if;

  update public.grade_components set published_at = coalesce(published_at, now())
    where course_id = p_course_id and kind = 'manual';
  perform public.write_audit('grade_record.closed', 'grade_record', v_record::text,
    jsonb_build_object('course_id', p_course_id, 'number', v_number));
  return v_number;
end;
$$;

create function public.request_grade_correction(
  p_record_id uuid,
  p_student_id uuid,
  p_new_grade numeric,
  p_new_condition public.grade_condition,
  p_reason text
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_line public.grade_record_lines%rowtype;
  v_record public.grade_records%rowtype;
  v_reason text := btrim(p_reason);
  v_grade numeric;
  v_id uuid;
begin
  select * into v_line from public.grade_record_lines where record_id = p_record_id and student_id = p_student_id;
  if not found or not private.can_manage_course(v_line.course_id) then
    raise exception 'record line not accessible' using errcode = '42501';
  end if;
  select * into v_record from public.grade_records where id = p_record_id;
  v_grade := round(p_new_grade, v_record.decimals);

  if v_reason is null or char_length(v_reason) not between 10 and 1000 then
    raise exception 'reason required' using errcode = '22023';
  end if;
  if (p_new_condition = 'absent') <> (v_grade is null) then
    raise exception 'grade and condition mismatch' using errcode = '22023';
  end if;
  if v_grade is not null and (v_grade < v_record.scale_min or v_grade > v_record.scale_max) then
    raise exception 'grade out of scale' using errcode = '22023';
  end if;
  if p_new_condition = 'approved' and v_grade < v_record.passing_grade then
    raise exception 'grade and condition mismatch' using errcode = '22023';
  end if;
  if v_grade is not distinct from v_line.final_grade and p_new_condition = v_line.condition then
    raise exception 'no change requested' using errcode = '22023';
  end if;

  insert into public.grade_corrections (record_id, course_id, student_id, previous_grade, previous_condition,
    new_grade, new_condition, reason, requested_by)
  values (p_record_id, v_line.course_id, p_student_id, v_line.final_grade, v_line.condition,
    v_grade, p_new_condition, v_reason, auth.uid())
  returning id into v_id;

  perform public.write_audit('grade_correction.requested', 'grade_correction', v_id::text,
    jsonb_build_object('record_id', p_record_id, 'student_id', p_student_id));
  return v_id;
end;
$$;

create function public.cancel_grade_correction(p_correction_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.grade_corrections set status = 'cancelled'
    where id = p_correction_id and requested_by = auth.uid() and status = 'pending';
  if not found then
    raise exception 'pending correction not found' using errcode = 'P0002';
  end if;
  perform public.write_audit('grade_correction.cancelled', 'grade_correction', p_correction_id::text, '{}'::jsonb);
end;
$$;

create function public.admin_review_grade_correction(p_correction_id uuid, p_approve boolean, p_note text default null)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_correction public.grade_corrections%rowtype;
begin
  perform private.assert_admin_aal2();
  if p_note is not null and char_length(p_note) > 1000 then
    raise exception 'note too long' using errcode = '22023';
  end if;

  select * into v_correction from public.grade_corrections where id = p_correction_id for update;
  if not found or v_correction.status <> 'pending' then
    raise exception 'pending correction not found' using errcode = 'P0002';
  end if;
  if v_correction.requested_by = auth.uid() then
    raise exception 'cannot review own correction' using errcode = '42501';
  end if;

  if p_approve then
    if v_correction.new_condition <> 'approved' and exists (
      select 1 from public.certificates
      where course_id = v_correction.course_id and student_id = v_correction.student_id
    ) then
      raise exception 'certificate already issued' using errcode = '55000';
    end if;
    update public.grade_record_lines
      set final_grade = v_correction.new_grade, condition = v_correction.new_condition, corrected_at = now()
      where record_id = v_correction.record_id and student_id = v_correction.student_id;
    if v_correction.new_condition = 'approved' then
      perform private.grant_certificate(v_correction.course_id, v_correction.student_id);
    end if;
  end if;

  update public.grade_corrections
    set status = case when p_approve then 'approved'::public.request_status else 'rejected'::public.request_status end,
        reviewed_by = auth.uid(), reviewed_at = now(), review_note = nullif(btrim(p_note), '')
    where id = p_correction_id;
  perform public.write_audit(
    case when p_approve then 'grade_correction.approved' else 'grade_correction.rejected' end,
    'grade_correction', p_correction_id::text,
    jsonb_build_object('record_id', v_correction.record_id, 'student_id', v_correction.student_id));
end;
$$;

create function public.issue_transcript()
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_student uuid := auth.uid();
  v_code text;
  v_content jsonb;
begin
  perform private.assert_active_student(v_student);

  select jsonb_build_object(
    'courses', coalesce(jsonb_agg(jsonb_build_object(
      'course_title', x.title, 'hours', x.hours, 'final_grade', x.final_grade,
      'scale_max', x.scale_max, 'record_number', x.number, 'closed_at', x.closed_at
    ) order by x.closed_at), '[]'::jsonb),
    'hours', coalesce(sum(x.hours), 0)
  ) into v_content
  from (
    select distinct on (l.course_id) c.title, c.hours, l.final_grade, r.scale_max, r.number, r.closed_at
    from public.grade_record_lines l
    join public.grade_records r on r.id = l.record_id
    join public.courses c on c.id = l.course_id
    where l.student_id = v_student and l.condition = 'approved'
    order by l.course_id, r.number desc
  ) x;

  if jsonb_array_length(v_content -> 'courses') = 0 then
    raise exception 'no approved courses' using errcode = 'P0002';
  end if;

  select code into v_code from public.transcripts
    where student_id = v_student and content = v_content
    order by issued_at desc limit 1;
  if v_code is not null then
    return v_code;
  end if;

  v_code := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 16));
  v_code := 'AN-' || substr(v_code, 1, 4) || '-' || substr(v_code, 5, 4) || '-' || substr(v_code, 9, 4) || '-' || substr(v_code, 13, 4);

  insert into public.transcripts (code, student_id, student_name, content)
  select v_code, p.id, p.full_name, v_content from public.profiles p where p.id = v_student;
  perform public.write_audit('transcript.issued', 'transcript', v_code, '{}'::jsonb);
  return v_code;
end;
$$;

create function public.validate_transcript(p_code text)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object('code', code, 'student_name', student_name, 'issued_at', issued_at, 'content', content)
  from public.transcripts where code = upper(btrim(p_code));
$$;

create or replace function public.request_enrollment(p_course_id uuid default null, p_program_id uuid default null)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_student uuid := auth.uid();
  v_id uuid;
begin
  if v_student is null then
    raise exception 'authentication required' using errcode = '42501';
  end if;
  if num_nonnulls(p_course_id, p_program_id) <> 1 then
    raise exception 'exactly one target is required' using errcode = '22023';
  end if;

  perform private.assert_active_student(v_student);
  if not exists (
    select 1 from auth.users u where u.id = v_student and u.email_confirmed_at is not null
  ) then
    raise exception 'confirmed email required' using errcode = '42501';
  end if;

  if p_course_id is not null then
    if not private.is_course_published(p_course_id) then
      raise exception 'course not available' using errcode = 'P0002';
    end if;
    if exists (
      select 1 from public.enrollments
      where course_id = p_course_id and student_id = v_student and status = 'active'
    ) then
      raise exception 'already enrolled' using errcode = '23505';
    end if;
    if exists (select 1 from private.missing_prerequisites(p_course_id, v_student)) then
      raise exception 'prerequisites not met' using errcode = 'P0001';
    end if;
  else
    if not private.is_program_published(p_program_id) then
      raise exception 'program not available' using errcode = 'P0002';
    end if;
    if exists (
      select 1 from public.program_enrollments
      where program_id = p_program_id and student_id = v_student and status = 'active'
    ) then
      raise exception 'already enrolled' using errcode = '23505';
    end if;
  end if;

  insert into public.enrollment_requests (student_id, course_id, program_id)
  values (v_student, p_course_id, p_program_id)
  returning id into v_id;
  return v_id;
end;
$$;

alter table public.course_grading enable row level security;
alter table public.grade_components enable row level security;
alter table public.component_grades enable row level security;
alter table public.lesson_attendance enable row level security;
alter table public.grade_records enable row level security;
alter table public.grade_record_lines enable row level security;
alter table public.grade_corrections enable row level security;
alter table public.course_prerequisites enable row level security;
alter table public.transcripts enable row level security;

create policy course_grading_select on public.course_grading
  for select to authenticated
  using ((select private.is_admin()) or private.is_teacher_of(course_id) or private.is_enrolled(course_id));
create policy course_grading_write on public.course_grading
  for all to authenticated
  using (private.can_manage_course(course_id))
  with check (private.can_manage_course(course_id));

create policy grade_components_select on public.grade_components
  for select to authenticated
  using ((select private.is_admin()) or private.is_teacher_of(course_id) or private.is_enrolled(course_id));
create policy grade_components_write on public.grade_components
  for all to authenticated
  using (private.can_manage_course(course_id))
  with check (private.can_manage_course(course_id));

create policy component_grades_select on public.component_grades
  for select to authenticated
  using (
    (select private.is_admin())
    or private.is_teacher_of(course_id)
    or (
      student_id = (select auth.uid())
      and exists (
        select 1 from public.grade_components c
        where c.id = component_id and c.published_at is not null
      )
    )
  );

create policy lesson_attendance_select on public.lesson_attendance
  for select to authenticated
  using (student_id = (select auth.uid()) or (select private.is_admin()) or private.is_teacher_of(course_id));

create policy grade_records_select on public.grade_records
  for select to authenticated
  using (
    (select private.is_admin())
    or private.is_teacher_of(course_id)
    or exists (
      select 1 from public.grade_record_lines l
      where l.record_id = id and l.student_id = (select auth.uid())
    )
  );

create policy grade_record_lines_select on public.grade_record_lines
  for select to authenticated
  using (student_id = (select auth.uid()) or (select private.is_admin()) or private.is_teacher_of(course_id));

create policy grade_corrections_select on public.grade_corrections
  for select to authenticated
  using ((select private.is_admin()) or private.is_teacher_of(course_id));

create policy course_prerequisites_select on public.course_prerequisites
  for select to anon, authenticated
  using (
    private.is_course_published(course_id)
    or (select private.is_admin())
    or private.is_teacher_of(course_id)
  );
create policy course_prerequisites_write_admin on public.course_prerequisites
  for all to authenticated
  using ((select private.is_admin_aal2()))
  with check ((select private.is_admin_aal2()));

create policy transcripts_select on public.transcripts
  for select to authenticated
  using (student_id = (select auth.uid()) or (select private.is_admin()));

revoke all on public.course_grading, public.grade_components, public.component_grades,
  public.lesson_attendance, public.grade_records, public.grade_record_lines,
  public.grade_corrections, public.transcripts from anon;
revoke insert, update, delete, truncate on public.component_grades, public.lesson_attendance,
  public.grade_records, public.grade_record_lines, public.grade_corrections, public.transcripts
  from authenticated;
revoke insert, update, delete, truncate on public.course_prerequisites from anon;

revoke execute on function public.guard_prerequisite_cycle() from public, anon, authenticated;
revoke execute on function private.missing_prerequisites(uuid, uuid) from public, anon, authenticated;
revoke execute on function private.grade_lines(uuid, boolean) from public, anon, authenticated;
revoke execute on function private.grant_certificate(uuid, uuid) from public, anon, authenticated;

revoke execute on function public.get_gradebook(uuid) from public, anon;
revoke execute on function public.get_my_course_grades() from public, anon;
revoke execute on function public.set_manual_grade(uuid, uuid, numeric, text) from public, anon;
revoke execute on function public.record_live_attendance(uuid) from public, anon;
revoke execute on function public.set_attendance(uuid, uuid, public.attendance_status) from public, anon;
revoke execute on function public.close_grade_record(uuid) from public, anon;
revoke execute on function public.request_grade_correction(uuid, uuid, numeric, public.grade_condition, text) from public, anon;
revoke execute on function public.cancel_grade_correction(uuid) from public, anon;
revoke execute on function public.admin_review_grade_correction(uuid, boolean, text) from public, anon;
revoke execute on function public.issue_transcript() from public, anon;
revoke execute on function public.validate_transcript(text) from public;

grant execute on function public.get_gradebook(uuid) to authenticated;
grant execute on function public.get_my_course_grades() to authenticated;
grant execute on function public.set_manual_grade(uuid, uuid, numeric, text) to authenticated;
grant execute on function public.record_live_attendance(uuid) to authenticated;
grant execute on function public.set_attendance(uuid, uuid, public.attendance_status) to authenticated;
grant execute on function public.close_grade_record(uuid) to authenticated;
grant execute on function public.request_grade_correction(uuid, uuid, numeric, public.grade_condition, text) to authenticated;
grant execute on function public.cancel_grade_correction(uuid) to authenticated;
grant execute on function public.admin_review_grade_correction(uuid, boolean, text) to authenticated;
grant execute on function public.issue_transcript() to authenticated;
grant execute on function public.validate_transcript(text) to anon, authenticated;
