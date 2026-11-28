create type public.enrollment_status as enum ('active', 'cancelled');
create type public.request_status as enum ('pending', 'approved', 'rejected', 'cancelled');

create table public.enrollments (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses (id) on delete restrict,
  student_id uuid not null references public.profiles (id) on delete restrict,
  status public.enrollment_status not null default 'active',
  enrolled_by uuid references public.profiles (id) on delete set null,
  enrolled_at timestamptz not null default now(),
  cancelled_at timestamptz,
  cancelled_by uuid references public.profiles (id) on delete set null,
  completed_at timestamptz,
  unique (course_id, student_id),
  constraint enrollments_cancel_fields check ((status = 'cancelled') = (cancelled_at is not null))
);
create index enrollments_student_idx on public.enrollments (student_id);
create index enrollments_course_status_idx on public.enrollments (course_id, status);
create index enrollments_course_completed_idx on public.enrollments (course_id, completed_at);
create index enrollments_enrolled_by_idx on public.enrollments (enrolled_by);
create index enrollments_cancelled_by_idx on public.enrollments (cancelled_by);

create table public.program_enrollments (
  id uuid primary key default gen_random_uuid(),
  program_id uuid not null references public.programs (id) on delete restrict,
  student_id uuid not null references public.profiles (id) on delete restrict,
  status public.enrollment_status not null default 'active',
  enrolled_by uuid references public.profiles (id) on delete set null,
  enrolled_at timestamptz not null default now(),
  cancelled_at timestamptz,
  cancelled_by uuid references public.profiles (id) on delete set null,
  completed_at timestamptz,
  unique (program_id, student_id),
  constraint program_enrollments_cancel_fields check ((status = 'cancelled') = (cancelled_at is not null))
);
create index program_enrollments_student_idx on public.program_enrollments (student_id);
create index program_enrollments_program_status_idx on public.program_enrollments (program_id, status);
create index program_enrollments_enrolled_by_idx on public.program_enrollments (enrolled_by);
create index program_enrollments_cancelled_by_idx on public.program_enrollments (cancelled_by);

create table public.enrollment_requests (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles (id) on delete restrict,
  course_id uuid references public.courses (id) on delete restrict,
  program_id uuid references public.programs (id) on delete restrict,
  status public.request_status not null default 'pending',
  requested_at timestamptz not null default now(),
  reviewed_by uuid references public.profiles (id) on delete set null,
  reviewed_at timestamptz,
  review_note text check (char_length(review_note) <= 1000),
  cancelled_at timestamptz,
  constraint enrollment_requests_one_target check (num_nonnulls(course_id, program_id) = 1),
  constraint enrollment_requests_reviewed_fields
    check (status not in ('approved', 'rejected') or reviewed_at is not null),
  constraint enrollment_requests_cancelled_fields check ((status = 'cancelled') = (cancelled_at is not null))
);
create unique index enrollment_requests_pending_course_uidx
  on public.enrollment_requests (student_id, course_id)
  where status = 'pending' and course_id is not null;
create unique index enrollment_requests_pending_program_uidx
  on public.enrollment_requests (student_id, program_id)
  where status = 'pending' and program_id is not null;
create index enrollment_requests_status_idx on public.enrollment_requests (status, requested_at);
create index enrollment_requests_student_idx on public.enrollment_requests (student_id);
create index enrollment_requests_course_idx on public.enrollment_requests (course_id);
create index enrollment_requests_program_idx on public.enrollment_requests (program_id);
create index enrollment_requests_reviewed_by_idx on public.enrollment_requests (reviewed_by);

create table public.lesson_progress (
  student_id uuid not null references public.profiles (id) on delete restrict,
  lesson_id uuid not null,
  course_id uuid not null,
  last_viewed_at timestamptz not null default now(),
  completed_at timestamptz,
  primary key (student_id, lesson_id),
  foreign key (lesson_id, course_id) references public.lessons (id, course_id) on delete restrict
);
create index lesson_progress_resume_idx on public.lesson_progress (student_id, course_id, last_viewed_at desc);
create index lesson_progress_lesson_idx on public.lesson_progress (lesson_id, course_id);
create index lesson_progress_course_idx on public.lesson_progress (course_id);

create function public.is_enrolled(p_course_id uuid)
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
  );
$$;

create function public.can_view_course_content(p_course_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.is_admin()
    or public.is_teacher_of(p_course_id)
    or (public.is_enrolled(p_course_id) and public.is_course_published(p_course_id));
$$;

create function public.is_student_of_current_teacher(p_student_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.enrollments e
    where e.student_id = p_student_id and public.is_teacher_of(e.course_id)
  );
$$;

create function public.has_program_enrollment(p_program_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.program_enrollments pe
    where pe.program_id = p_program_id and pe.student_id = auth.uid() and pe.status = 'active'
  );
$$;

create function public.teaches_in_program(p_program_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.program_courses pc
    where pc.program_id = p_program_id and public.is_teacher_of(pc.course_id)
  );
$$;

alter table public.enrollments enable row level security;
alter table public.program_enrollments enable row level security;
alter table public.enrollment_requests enable row level security;
alter table public.lesson_progress enable row level security;

create policy course_modules_select on public.course_modules
  for select to authenticated
  using (public.can_view_course_content(course_id));
create policy course_modules_write on public.course_modules
  for all to authenticated
  using (public.can_manage_course(course_id))
  with check (public.can_manage_course(course_id));

create policy lessons_select on public.lessons
  for select to authenticated
  using (
    (select public.is_admin())
    or public.is_teacher_of(course_id)
    or (status = 'published' and public.is_enrolled(course_id) and public.is_course_published(course_id))
  );
create policy lessons_write on public.lessons
  for all to authenticated
  using (public.can_manage_course(course_id))
  with check (public.can_manage_course(course_id));

create policy lesson_materials_select on public.lesson_materials
  for select to authenticated
  using (
    (select public.is_admin())
    or public.is_teacher_of(course_id)
    or (
      public.is_enrolled(course_id)
      and public.is_course_published(course_id)
      and exists (
        select 1 from public.lessons l
        where l.id = lesson_id and l.status = 'published'
      )
    )
  );
create policy lesson_materials_write on public.lesson_materials
  for all to authenticated
  using (public.can_manage_course(course_id))
  with check (public.can_manage_course(course_id));

create policy profiles_select_teacher_students on public.profiles
  for select to authenticated
  using (public.is_student_of_current_teacher(id));

create policy programs_select_enrolled on public.programs
  for select to authenticated
  using (public.has_program_enrollment(id));

create policy enrollments_select on public.enrollments
  for select to authenticated
  using (
    student_id = (select auth.uid())
    or (select public.is_admin())
    or public.is_teacher_of(course_id)
  );

create policy program_enrollments_select on public.program_enrollments
  for select to authenticated
  using (
    student_id = (select auth.uid())
    or (select public.is_admin())
    or public.teaches_in_program(program_id)
  );

create policy enrollment_requests_select on public.enrollment_requests
  for select to authenticated
  using (student_id = (select auth.uid()) or (select public.is_admin()));

create policy lesson_progress_select on public.lesson_progress
  for select to authenticated
  using (
    student_id = (select auth.uid())
    or (select public.is_admin())
    or public.is_teacher_of(course_id)
  );

revoke all on public.enrollments, public.program_enrollments, public.enrollment_requests,
  public.lesson_progress from anon;
revoke insert, update, delete, truncate on public.enrollments, public.program_enrollments,
  public.enrollment_requests, public.lesson_progress from authenticated;

create function public.assert_admin_aal2()
returns void
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.is_admin_aal2() then
    raise exception 'admin with two-factor authentication required' using errcode = '42501';
  end if;
end;
$$;

create function public.assert_active_student(p_student_id uuid)
returns void
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1 from public.profiles
    where id = p_student_id and role = 'student' and is_active
  ) then
    raise exception 'active student not found' using errcode = 'P0002';
  end if;
end;
$$;

create function public.enroll_student_internal(p_course_id uuid, p_student_id uuid)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_id uuid;
begin
  insert into public.enrollments (course_id, student_id, enrolled_by)
  values (p_course_id, p_student_id, auth.uid())
  on conflict (course_id, student_id) do update
    set status = 'active',
        cancelled_at = null,
        cancelled_by = null,
        enrolled_by = excluded.enrolled_by,
        enrolled_at = now()
    where public.enrollments.status = 'cancelled'
  returning id into v_id;

  if v_id is null then
    select id into v_id from public.enrollments
    where course_id = p_course_id and student_id = p_student_id;
    return v_id;
  end if;

  perform public.write_audit('enrollment.created', 'enrollment', v_id::text,
    jsonb_build_object('course_id', p_course_id, 'student_id', p_student_id));
  return v_id;
end;
$$;

create function public.enroll_program_internal(p_program_id uuid, p_student_id uuid)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_id uuid;
  v_course record;
begin
  insert into public.program_enrollments (program_id, student_id, enrolled_by)
  values (p_program_id, p_student_id, auth.uid())
  on conflict (program_id, student_id) do update
    set status = 'active',
        cancelled_at = null,
        cancelled_by = null,
        enrolled_by = excluded.enrolled_by,
        enrolled_at = now()
    where public.program_enrollments.status = 'cancelled'
  returning id into v_id;

  if v_id is null then
    select id into v_id from public.program_enrollments
    where program_id = p_program_id and student_id = p_student_id;
  else
    perform public.write_audit('program_enrollment.created', 'program_enrollment', v_id::text,
      jsonb_build_object('program_id', p_program_id, 'student_id', p_student_id));
  end if;

  for v_course in
    select course_id from public.program_courses where program_id = p_program_id order by position
  loop
    perform public.enroll_student_internal(v_course.course_id, p_student_id);
  end loop;

  return v_id;
end;
$$;

create function public.admin_enroll_student(p_course_id uuid, p_student_id uuid)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform public.assert_admin_aal2();
  perform public.assert_active_student(p_student_id);
  if not exists (select 1 from public.courses where id = p_course_id) then
    raise exception 'course not found' using errcode = 'P0002';
  end if;
  return public.enroll_student_internal(p_course_id, p_student_id);
end;
$$;

create function public.admin_enroll_student_in_program(p_program_id uuid, p_student_id uuid)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform public.assert_admin_aal2();
  perform public.assert_active_student(p_student_id);
  if not exists (select 1 from public.programs where id = p_program_id) then
    raise exception 'program not found' using errcode = 'P0002';
  end if;
  return public.enroll_program_internal(p_program_id, p_student_id);
end;
$$;

create function public.admin_cancel_enrollment(p_enrollment_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform public.assert_admin_aal2();
  update public.enrollments
    set status = 'cancelled', cancelled_at = now(), cancelled_by = auth.uid()
    where id = p_enrollment_id and status = 'active';
  if not found then
    raise exception 'active enrollment not found' using errcode = 'P0002';
  end if;
  perform public.write_audit('enrollment.cancelled', 'enrollment', p_enrollment_id::text, '{}'::jsonb);
end;
$$;

create function public.admin_cancel_program_enrollment(p_program_enrollment_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform public.assert_admin_aal2();
  update public.program_enrollments
    set status = 'cancelled', cancelled_at = now(), cancelled_by = auth.uid()
    where id = p_program_enrollment_id and status = 'active';
  if not found then
    raise exception 'active program enrollment not found' using errcode = 'P0002';
  end if;
  perform public.write_audit('program_enrollment.cancelled', 'program_enrollment',
    p_program_enrollment_id::text, '{}'::jsonb);
end;
$$;

create function public.request_enrollment(p_course_id uuid default null, p_program_id uuid default null)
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

  perform public.assert_active_student(v_student);
  if not exists (
    select 1 from auth.users u where u.id = v_student and u.email_confirmed_at is not null
  ) then
    raise exception 'confirmed email required' using errcode = '42501';
  end if;

  if p_course_id is not null then
    if not public.is_course_published(p_course_id) then
      raise exception 'course not available' using errcode = 'P0002';
    end if;
    if exists (
      select 1 from public.enrollments
      where course_id = p_course_id and student_id = v_student and status = 'active'
    ) then
      raise exception 'already enrolled' using errcode = '23505';
    end if;
  else
    if not public.is_program_published(p_program_id) then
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

create function public.cancel_enrollment_request(p_request_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.enrollment_requests
    set status = 'cancelled', cancelled_at = now()
    where id = p_request_id and student_id = auth.uid() and status = 'pending';
  if not found then
    raise exception 'pending request not found' using errcode = 'P0002';
  end if;
end;
$$;

create function public.admin_approve_enrollment_request(p_request_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_request public.enrollment_requests%rowtype;
begin
  perform public.assert_admin_aal2();

  select * into v_request from public.enrollment_requests where id = p_request_id for update;
  if not found or v_request.status <> 'pending' then
    raise exception 'pending request not found' using errcode = 'P0002';
  end if;

  perform public.assert_active_student(v_request.student_id);
  if v_request.course_id is not null then
    perform public.enroll_student_internal(v_request.course_id, v_request.student_id);
  else
    perform public.enroll_program_internal(v_request.program_id, v_request.student_id);
  end if;

  update public.enrollment_requests
    set status = 'approved', reviewed_by = auth.uid(), reviewed_at = now()
    where id = p_request_id;
  perform public.write_audit('enrollment_request.approved', 'enrollment_request', p_request_id::text, '{}'::jsonb);
end;
$$;

create function public.admin_reject_enrollment_request(p_request_id uuid, p_note text default null)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform public.assert_admin_aal2();
  if p_note is not null and char_length(p_note) > 1000 then
    raise exception 'note too long' using errcode = '22023';
  end if;

  update public.enrollment_requests
    set status = 'rejected', reviewed_by = auth.uid(), reviewed_at = now(),
        review_note = nullif(btrim(p_note), '')
    where id = p_request_id and status = 'pending';
  if not found then
    raise exception 'pending request not found' using errcode = 'P0002';
  end if;
  perform public.write_audit('enrollment_request.rejected', 'enrollment_request', p_request_id::text, '{}'::jsonb);
end;
$$;

create function public.record_lesson_progress(p_lesson_id uuid, p_completed boolean default false)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_course uuid;
begin
  select l.course_id into v_course
  from public.lessons l
  where l.id = p_lesson_id and l.status = 'published';

  if v_course is null
     or not public.is_course_published(v_course)
     or not public.is_enrolled(v_course) then
    raise exception 'lesson not accessible' using errcode = '42501';
  end if;

  insert into public.lesson_progress (student_id, lesson_id, course_id, last_viewed_at, completed_at)
  values (auth.uid(), p_lesson_id, v_course, now(), case when p_completed then now() end)
  on conflict (student_id, lesson_id) do update
    set last_viewed_at = now(),
        completed_at = case
          when p_completed then coalesce(public.lesson_progress.completed_at, now())
          else public.lesson_progress.completed_at
        end;
end;
$$;

revoke execute on function public.enroll_student_internal(uuid, uuid) from public, anon, authenticated;
revoke execute on function public.enroll_program_internal(uuid, uuid) from public, anon, authenticated;
revoke execute on function public.assert_admin_aal2() from public, anon, authenticated;
revoke execute on function public.assert_active_student(uuid) from public, anon, authenticated;

revoke execute on function public.admin_enroll_student(uuid, uuid) from public, anon;
revoke execute on function public.admin_enroll_student_in_program(uuid, uuid) from public, anon;
revoke execute on function public.admin_cancel_enrollment(uuid) from public, anon;
revoke execute on function public.admin_cancel_program_enrollment(uuid) from public, anon;
revoke execute on function public.request_enrollment(uuid, uuid) from public, anon;
revoke execute on function public.cancel_enrollment_request(uuid) from public, anon;
revoke execute on function public.admin_approve_enrollment_request(uuid) from public, anon;
revoke execute on function public.admin_reject_enrollment_request(uuid, text) from public, anon;
revoke execute on function public.record_lesson_progress(uuid, boolean) from public, anon;

grant execute on function public.admin_enroll_student(uuid, uuid) to authenticated;
grant execute on function public.admin_enroll_student_in_program(uuid, uuid) to authenticated;
grant execute on function public.admin_cancel_enrollment(uuid) to authenticated;
grant execute on function public.admin_cancel_program_enrollment(uuid) to authenticated;
grant execute on function public.request_enrollment(uuid, uuid) to authenticated;
grant execute on function public.cancel_enrollment_request(uuid) to authenticated;
grant execute on function public.admin_approve_enrollment_request(uuid) to authenticated;
grant execute on function public.admin_reject_enrollment_request(uuid, text) to authenticated;
grant execute on function public.record_lesson_progress(uuid, boolean) to authenticated;
