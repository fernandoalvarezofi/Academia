begin;

set local app.privileged = 'on';

insert into auth.users (id, email, raw_app_meta_data, raw_user_meta_data, email_confirmed_at) values
  ('00000000-0000-4000-8000-0000000000a1', 'prueba-admin1@example.test', '{"signup_source":"admin_invite"}', '{"full_name":"PRUEBA Admin 1"}', now()),
  ('00000000-0000-4000-8000-0000000000a2', 'prueba-admin2@example.test', '{"signup_source":"admin_invite"}', '{"full_name":"PRUEBA Admin 2"}', now()),
  ('00000000-0000-4000-8000-0000000000b1', 'prueba-docente1@example.test', '{"signup_source":"admin_invite"}', '{"full_name":"PRUEBA Docente 1"}', now()),
  ('00000000-0000-4000-8000-0000000000b2', 'prueba-docente2@example.test', '{"signup_source":"admin_invite"}', '{"full_name":"PRUEBA Docente 2"}', now()),
  ('00000000-0000-4000-8000-0000000000c1', 'prueba-alumno1@example.test', '{"signup_source":"admin_invite"}', '{"full_name":"PRUEBA Alumno 1"}', now()),
  ('00000000-0000-4000-8000-0000000000c2', 'prueba-alumno2@example.test', '{"signup_source":"admin_invite"}', '{"full_name":"PRUEBA Alumno 2"}', now());

update public.profiles set role = 'admin' where id in ('00000000-0000-4000-8000-0000000000a1', '00000000-0000-4000-8000-0000000000a2');
update public.profiles set role = 'teacher' where id in ('00000000-0000-4000-8000-0000000000b1', '00000000-0000-4000-8000-0000000000b2');

insert into public.courses (id, slug, title, status, hours) values
  ('00000000-0000-4000-8000-0000000000d1', 'prueba-notas-1', 'PRUEBA Curso 1', 'published', 10),
  ('00000000-0000-4000-8000-0000000000d2', 'prueba-notas-2', 'PRUEBA Curso 2', 'published', 10);
insert into public.course_teachers (course_id, teacher_id) values
  ('00000000-0000-4000-8000-0000000000d1', '00000000-0000-4000-8000-0000000000b1');
insert into public.course_prerequisites (course_id, required_course_id) values
  ('00000000-0000-4000-8000-0000000000d2', '00000000-0000-4000-8000-0000000000d1');

insert into public.course_modules (id, course_id, title, position) values
  ('00000000-0000-4000-8000-0000000000e1', '00000000-0000-4000-8000-0000000000d1', 'PRUEBA Módulo', 0),
  ('00000000-0000-4000-8000-0000000000e2', '00000000-0000-4000-8000-0000000000d2', 'PRUEBA Módulo', 0);
insert into public.lessons (id, module_id, course_id, title, type, position, status, scheduled_at) values
  ('00000000-0000-4000-8000-0000000000f1', '00000000-0000-4000-8000-0000000000e1', '00000000-0000-4000-8000-0000000000d1', 'PRUEBA Clase en vivo', 'live_session', 0, 'published', now() - interval '1 hour'),
  ('00000000-0000-4000-8000-0000000000f2', '00000000-0000-4000-8000-0000000000e2', '00000000-0000-4000-8000-0000000000d2', 'PRUEBA Lección', 'resource', 0, 'published', null);
insert into public.quizzes (id, course_id, title, passing_score, status) values
  ('00000000-0000-4000-8000-000000000011', '00000000-0000-4000-8000-0000000000d1', 'PRUEBA Cuestionario', 60, 'published');

insert into public.enrollments (course_id, student_id) values
  ('00000000-0000-4000-8000-0000000000d1', '00000000-0000-4000-8000-0000000000c1'),
  ('00000000-0000-4000-8000-0000000000d1', '00000000-0000-4000-8000-0000000000c2'),
  ('00000000-0000-4000-8000-0000000000d2', '00000000-0000-4000-8000-0000000000c1');
insert into public.quiz_attempts (quiz_id, student_id, attempt_number, status, submitted_at, score, passed) values
  ('00000000-0000-4000-8000-000000000011', '00000000-0000-4000-8000-0000000000c1', 1, 'submitted', now(), 80, true);

do $$ begin
  begin
    insert into public.course_prerequisites (course_id, required_course_id) values
      ('00000000-0000-4000-8000-0000000000d1', '00000000-0000-4000-8000-0000000000d2');
    raise exception 'FALLA: se permitió un ciclo de correlativas';
  exception when check_violation then null;
  end;
end $$;

select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000000b1","role":"authenticated","aal":"aal2"}', true);
set local role authenticated;

insert into public.course_grading (course_id, scale_min, scale_max, passing_grade, decimals, min_attendance_percent)
  values ('00000000-0000-4000-8000-0000000000d1', 1, 10, 6, 0, 50);
insert into public.grade_components (id, course_id, title, kind, quiz_id, weight, position) values
  ('00000000-0000-4000-8000-000000000021', '00000000-0000-4000-8000-0000000000d1', 'Cuestionario', 'quiz', '00000000-0000-4000-8000-000000000011', 50, 0);
insert into public.grade_components (id, course_id, title, kind, weight, required, position) values
  ('00000000-0000-4000-8000-000000000022', '00000000-0000-4000-8000-0000000000d1', 'Parcial', 'manual', 50, true, 1);

select public.set_manual_grade('00000000-0000-4000-8000-000000000022', '00000000-0000-4000-8000-0000000000c1', 7, 'Muy bien');
select public.set_manual_grade('00000000-0000-4000-8000-000000000022', '00000000-0000-4000-8000-0000000000c2', 3, null);
select public.set_attendance('00000000-0000-4000-8000-0000000000f1', '00000000-0000-4000-8000-0000000000c1', 'present');

do $$
declare v record;
begin
  select * into v from public.get_gradebook('00000000-0000-4000-8000-0000000000d1') g
    where g.student_id = '00000000-0000-4000-8000-0000000000c1';
  if v.final_grade <> 8 or v.condition <> 'approved' or v.attendance_percent <> 100 then
    raise exception 'FALLA: planilla alumno 1 = % % %', v.final_grade, v.condition, v.attendance_percent;
  end if;
end $$;

reset role;

select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000000c2","role":"authenticated","aal":"aal1"}', true);
set local role authenticated;
select public.record_live_attendance('00000000-0000-4000-8000-0000000000f1');
do $$ begin
  if (select status from public.lesson_attendance where student_id = '00000000-0000-4000-8000-0000000000c2') <> 'present' then
    raise exception 'FALLA: no se registró la asistencia automática';
  end if;
end $$;
reset role;

select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000000b1","role":"authenticated","aal":"aal2"}', true);
set local role authenticated;
select public.set_attendance('00000000-0000-4000-8000-0000000000f1', '00000000-0000-4000-8000-0000000000c2', 'absent');
do $$
declare v record;
begin
  select * into v from public.get_gradebook('00000000-0000-4000-8000-0000000000d1') g
    where g.student_id = '00000000-0000-4000-8000-0000000000c2';
  if v.final_grade <> 2 or v.condition <> 'failed' or v.attendance_percent <> 0 then
    raise exception 'FALLA: planilla alumno 2 = % % %', v.final_grade, v.condition, v.attendance_percent;
  end if;
end $$;
reset role;

select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000000b2","role":"authenticated","aal":"aal2"}', true);
set local role authenticated;
do $$ begin
  begin
    perform public.get_gradebook('00000000-0000-4000-8000-0000000000d1');
    raise exception 'FALLA: docente no asignado vio la planilla';
  exception when insufficient_privilege then null;
  end;
  begin
    perform public.set_manual_grade('00000000-0000-4000-8000-000000000022', '00000000-0000-4000-8000-0000000000c1', 10, null);
    raise exception 'FALLA: docente no asignado cargó una nota';
  exception when insufficient_privilege then null;
  end;
  if exists (select 1 from public.component_grades) then
    raise exception 'FALLA: docente no asignado ve notas';
  end if;
end $$;
reset role;

select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000000b1","role":"authenticated","aal":"aal1"}', true);
set local role authenticated;
do $$ begin
  begin
    perform public.set_manual_grade('00000000-0000-4000-8000-000000000022', '00000000-0000-4000-8000-0000000000c1', 10, null);
    raise exception 'FALLA: se cargó una nota sin doble factor';
  exception when insufficient_privilege then null;
  end;
end $$;
reset role;

select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000000c1","role":"authenticated","aal":"aal1"}', true);
set local role authenticated;
do $$
declare v record;
begin
  select * into v from public.get_my_course_grades() g where g.course_id = '00000000-0000-4000-8000-0000000000d1';
  if v.provisional_grade <> 8 or jsonb_array_length(v.components) <> 1 or v.final_grade is not null then
    raise exception 'FALLA: libreta provisoria = % % %', v.provisional_grade, v.components, v.final_grade;
  end if;
  if exists (select 1 from public.component_grades) then
    raise exception 'FALLA: el alumno ve una nota sin publicar';
  end if;
  if exists (select 1 from public.lessons where course_id = '00000000-0000-4000-8000-0000000000d2') then
    raise exception 'FALLA: el alumno ve un curso con correlativas pendientes';
  end if;
  begin
    perform public.set_manual_grade('00000000-0000-4000-8000-000000000022', '00000000-0000-4000-8000-0000000000c1', 10, null);
    raise exception 'FALLA: un alumno cargó una nota';
  exception when insufficient_privilege then null;
  end;
  begin
    insert into public.lesson_attendance (lesson_id, course_id, student_id, status)
      values ('00000000-0000-4000-8000-0000000000f1', '00000000-0000-4000-8000-0000000000d1', '00000000-0000-4000-8000-0000000000c1', 'present');
    raise exception 'FALLA: un alumno escribió asistencia directo';
  exception when insufficient_privilege then null;
  end;
end $$;
reset role;

select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000000b1","role":"authenticated","aal":"aal2"}', true);
set local role authenticated;
do $$ begin
  if public.close_grade_record('00000000-0000-4000-8000-0000000000d1') <> 1 then
    raise exception 'FALLA: número de acta';
  end if;
  begin
    perform public.set_manual_grade('00000000-0000-4000-8000-000000000022', '00000000-0000-4000-8000-0000000000c1', 10, null);
    raise exception 'FALLA: se modificó la nota de un aprobado con acta cerrada';
  exception when object_not_in_prerequisite_state then null;
  end;
  begin
    update public.grade_record_lines set final_grade = 10;
    raise exception 'FALLA: se editó un acta directamente';
  exception when insufficient_privilege then null;
  end;
  perform public.request_grade_correction(
    (select id from public.grade_records where course_id = '00000000-0000-4000-8000-0000000000d1'),
    '00000000-0000-4000-8000-0000000000c2', 4, 'failed', 'PRUEBA error de carga en el parcial');
end $$;
reset role;

select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000000c1","role":"authenticated","aal":"aal1"}', true);
set local role authenticated;
do $$
declare v record;
begin
  select * into v from public.get_my_course_grades() g where g.course_id = '00000000-0000-4000-8000-0000000000d1';
  if v.final_grade <> 8 or v.final_condition <> 'approved' or v.record_number <> 1 then
    raise exception 'FALLA: libreta definitiva = % % %', v.final_grade, v.final_condition, v.record_number;
  end if;
  if not exists (select 1 from public.certificates where course_id = '00000000-0000-4000-8000-0000000000d1') then
    raise exception 'FALLA: no se emitió el certificado al cerrar el acta';
  end if;
  if not exists (select 1 from public.lessons where course_id = '00000000-0000-4000-8000-0000000000d2') then
    raise exception 'FALLA: la correlativa aprobada no habilitó el curso';
  end if;
  if public.issue_transcript() <> public.issue_transcript() then
    raise exception 'FALLA: el analítico sin cambios generó otro código';
  end if;
  if exists (select 1 from public.grade_corrections) then
    raise exception 'FALLA: el alumno ve correcciones';
  end if;
end $$;
reset role;

select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000000a1","role":"authenticated","aal":"aal2"}', true);
set local role authenticated;
do $$
declare v_correction uuid;
begin
  select id into v_correction from public.grade_corrections where status = 'pending';
  perform public.admin_review_grade_correction(v_correction, true, null);
  if (select final_grade from public.grade_record_lines where student_id = '00000000-0000-4000-8000-0000000000c2') <> 4 then
    raise exception 'FALLA: la corrección aprobada no cambió el acta';
  end if;
  v_correction := public.request_grade_correction(
    (select id from public.grade_records where course_id = '00000000-0000-4000-8000-0000000000d1'),
    '00000000-0000-4000-8000-0000000000c2', 5, 'failed', 'PRUEBA segunda corrección del parcial');
  begin
    perform public.admin_review_grade_correction(v_correction, true, null);
    raise exception 'FALLA: un administrador aprobó su propia corrección';
  exception when insufficient_privilege then null;
  end;
end $$;
reset role;

select set_config('request.jwt.claims', '{"sub":"00000000-0000-4000-8000-0000000000b1","role":"authenticated","aal":"aal2"}', true);
set local role authenticated;
do $$ begin
  begin
    perform public.admin_review_grade_correction((select id from public.grade_corrections where status = 'pending'), true, null);
    raise exception 'FALLA: un docente aprobó una corrección';
  exception when insufficient_privilege then null;
  end;
end $$;
reset role;

select set_config('request.jwt.claims', '{"role":"anon"}', true);
set local role anon;
do $$ begin
  begin
    perform 1 from public.course_grading;
    raise exception 'FALLA: anónimo leyó la configuración de notas';
  exception when insufficient_privilege then null;
  end;
  if public.validate_transcript('AN-0000-0000-0000-0000') is not null then
    raise exception 'FALLA: la validación devolvió un analítico inexistente';
  end if;
end $$;
reset role;

do $$ begin
  if public.validate_transcript((select code from public.transcripts
      where student_id = '00000000-0000-4000-8000-0000000000c1' limit 1)) is null then
    raise exception 'FALLA: la validación pública del analítico no encontró el código';
  end if;
end $$;

select 'OK: todas las verificaciones de notas pasaron' as resultado;

rollback;
