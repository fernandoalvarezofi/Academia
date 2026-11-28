create function public.issue_certificate_if_eligible(p_course_id uuid, p_student_id uuid)
returns void language plpgsql security definer set search_path = ''
as $$
declare
  v_quizzes integer;
  v_eligible boolean;
  v_code text;
begin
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
  if not coalesce(v_eligible, false) then
    return;
  end if;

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

create function public.start_quiz_attempt(p_quiz_id uuid)
returns uuid language plpgsql security definer set search_path = ''
as $$
declare
  v_quiz public.quizzes%rowtype;
  v_count integer;
  v_open uuid;
  v_id uuid;
begin
  select * into v_quiz from public.quizzes where id = p_quiz_id and status = 'published';
  if not found or not public.is_course_published(v_quiz.course_id) or not public.is_enrolled(v_quiz.course_id) then
    raise exception 'quiz not accessible' using errcode = '42501';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(p_quiz_id::text || auth.uid()::text, 0));

  select id into v_open from public.quiz_attempts
    where quiz_id = p_quiz_id and student_id = auth.uid() and status = 'in_progress';
  if v_open is not null then
    return v_open;
  end if;

  select count(*) into v_count from public.quiz_attempts where quiz_id = p_quiz_id and student_id = auth.uid();
  if v_quiz.max_attempts is not null and v_count >= v_quiz.max_attempts then
    raise exception 'no attempts left' using errcode = 'P0001';
  end if;

  insert into public.quiz_attempts (quiz_id, student_id, attempt_number, deadline_at)
  values (p_quiz_id, auth.uid(), v_count + 1,
    case when v_quiz.time_limit_minutes is not null then now() + make_interval(mins => v_quiz.time_limit_minutes) end)
  returning id into v_id;
  return v_id;
end;
$$;

create function public.get_attempt_questions(p_attempt_id uuid)
returns jsonb language plpgsql stable security definer set search_path = ''
as $$
declare
  v_attempt public.quiz_attempts%rowtype;
begin
  select * into v_attempt from public.quiz_attempts where id = p_attempt_id and student_id = auth.uid();
  if not found then
    raise exception 'attempt not found' using errcode = 'P0002';
  end if;
  return jsonb_build_object(
    'status', v_attempt.status,
    'deadline_at', v_attempt.deadline_at,
    'score', v_attempt.score,
    'passed', v_attempt.passed,
    'questions', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', q.id, 'prompt', q.prompt, 'type', q.type,
        'selected', (select selected_option_id from public.attempt_answers aa where aa.attempt_id = p_attempt_id and aa.question_id = q.id),
        'options', (select jsonb_agg(jsonb_build_object('id', o.id, 'text', o.text) order by o.position)
                    from public.quiz_options o where o.question_id = q.id)
      ) order by q.position)
      from public.quiz_questions q where q.quiz_id = v_attempt.quiz_id
    ), '[]'::jsonb)
  );
end;
$$;

create function public.save_attempt_answer(p_attempt_id uuid, p_question_id uuid, p_option_id uuid)
returns void language plpgsql security definer set search_path = ''
as $$
begin
  if not exists (
    select 1 from public.quiz_attempts a
    join public.quiz_questions q on q.quiz_id = a.quiz_id and q.id = p_question_id
    join public.quiz_options o on o.question_id = q.id and o.id = p_option_id
    where a.id = p_attempt_id and a.student_id = auth.uid() and a.status = 'in_progress'
      and (a.deadline_at is null or a.deadline_at > now())
  ) then
    raise exception 'answer not accepted' using errcode = '42501';
  end if;

  insert into public.attempt_answers (attempt_id, question_id, selected_option_id)
  values (p_attempt_id, p_question_id, p_option_id)
  on conflict (attempt_id, question_id) do update set selected_option_id = excluded.selected_option_id, answered_at = now();
end;
$$;

create function public.submit_quiz_attempt(p_attempt_id uuid)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  v_attempt public.quiz_attempts%rowtype;
  v_quiz public.quizzes%rowtype;
  v_total integer;
  v_earned integer;
  v_score integer;
begin
  select * into v_attempt from public.quiz_attempts
    where id = p_attempt_id and student_id = auth.uid() for update;
  if not found then
    raise exception 'attempt not found' using errcode = 'P0002';
  end if;
  if v_attempt.status <> 'in_progress' then
    return jsonb_build_object('score', v_attempt.score, 'passed', v_attempt.passed);
  end if;
  select * into v_quiz from public.quizzes where id = v_attempt.quiz_id;

  update public.attempt_answers aa set is_correct = o.is_correct
    from public.quiz_options o where o.id = aa.selected_option_id and aa.attempt_id = p_attempt_id;

  select coalesce(sum(points), 0) into v_total from public.quiz_questions where quiz_id = v_quiz.id;
  select coalesce(sum(q.points), 0) into v_earned
    from public.attempt_answers aa join public.quiz_questions q on q.id = aa.question_id
    where aa.attempt_id = p_attempt_id and aa.is_correct;
  v_score := case when v_total = 0 then 0 else round(v_earned * 100.0 / v_total) end;

  update public.quiz_attempts set
    status = case when deadline_at is not null and deadline_at < now() then 'expired'::public.attempt_status else 'submitted'::public.attempt_status end,
    submitted_at = now(), score = v_score, passed = v_score >= v_quiz.passing_score
  where id = p_attempt_id;

  perform public.issue_certificate_if_eligible(v_quiz.course_id, auth.uid());
  return jsonb_build_object('score', v_score, 'passed', v_score >= v_quiz.passing_score);
end;
$$;

create function public.validate_certificate(p_code text)
returns jsonb language sql stable security definer set search_path = ''
as $$
  select jsonb_build_object('student_name', student_name, 'course_title', course_title,
    'course_hours', course_hours, 'issued_at', issued_at, 'code', code)
  from public.certificates where code = upper(btrim(p_code));
$$;

create or replace function public.record_lesson_progress(p_lesson_id uuid, p_completed boolean default false)
returns void language plpgsql security definer set search_path = ''
as $$
declare
  v_course uuid;
begin
  select l.course_id into v_course from public.lessons l where l.id = p_lesson_id and l.status = 'published';
  if v_course is null or not public.is_course_published(v_course) or not public.is_enrolled(v_course) then
    raise exception 'lesson not accessible' using errcode = '42501';
  end if;

  insert into public.lesson_progress (student_id, lesson_id, course_id, last_viewed_at, completed_at)
  values (auth.uid(), p_lesson_id, v_course, now(), case when p_completed then now() end)
  on conflict (student_id, lesson_id) do update
    set last_viewed_at = now(),
        completed_at = case when p_completed then coalesce(public.lesson_progress.completed_at, now())
                            else public.lesson_progress.completed_at end;

  if p_completed then
    perform public.issue_certificate_if_eligible(v_course, auth.uid());
  end if;
end;
$$;

revoke execute on function public.issue_certificate_if_eligible(uuid, uuid) from public, anon, authenticated;
revoke execute on function public.start_quiz_attempt(uuid) from public, anon;
revoke execute on function public.get_attempt_questions(uuid) from public, anon;
revoke execute on function public.save_attempt_answer(uuid, uuid, uuid) from public, anon;
revoke execute on function public.submit_quiz_attempt(uuid) from public, anon;
grant execute on function public.start_quiz_attempt(uuid) to authenticated;
grant execute on function public.get_attempt_questions(uuid) to authenticated;
grant execute on function public.save_attempt_answer(uuid, uuid, uuid) to authenticated;
grant execute on function public.submit_quiz_attempt(uuid) to authenticated;
grant execute on function public.validate_certificate(text) to anon, authenticated;
