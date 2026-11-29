create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to anon, authenticated, service_role;

do $$
declare
  helpers text[] := array[
    'can_manage_course', 'can_view_course_content', 'current_user_role', 'has_program_enrollment',
    'is_admin', 'is_admin_aal2', 'is_course_published', 'is_enrolled', 'is_program_published',
    'is_student_of_current_teacher', 'is_teacher_of', 'quiz_course_id', 'teaches_in_program',
    'can_access_thread', 'has_aal2', 'storage_course_id', 'assert_admin_aal2', 'assert_active_student'
  ];
  fn record;
  original text;
  rewritten text;
  helper text;
begin
  for fn in
    select p.oid from pg_proc p
    where p.pronamespace = 'public'::regnamespace and p.proname = any (helpers)
  loop
    execute format('alter function %s set schema private', fn.oid::regprocedure);
  end loop;

  for fn in
    select p.oid from pg_proc p
    where p.pronamespace in ('public'::regnamespace, 'private'::regnamespace) and p.prokind = 'f'
  loop
    original := pg_get_functiondef(fn.oid);
    rewritten := original;
    foreach helper in array helpers loop
      rewritten := replace(rewritten, 'public.' || helper || '(', 'private.' || helper || '(');
    end loop;
    if rewritten <> original then
      execute rewritten;
    end if;
  end loop;
end;
$$;
