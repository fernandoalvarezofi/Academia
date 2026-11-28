create type public.question_type as enum ('multiple_choice', 'true_false');
create type public.attempt_status as enum ('in_progress', 'submitted', 'expired');

create table public.quizzes (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses (id) on delete restrict,
  module_id uuid references public.course_modules (id) on delete set null,
  title text not null check (char_length(title) between 1 and 200),
  description text check (char_length(description) <= 5000),
  max_attempts integer check (max_attempts is null or max_attempts > 0),
  time_limit_minutes integer check (time_limit_minutes is null or time_limit_minutes between 1 and 600),
  passing_score integer not null default 60 check (passing_score between 0 and 100),
  status public.publication_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, course_id)
);
create index quizzes_course_idx on public.quizzes (course_id, status);
create index quizzes_module_idx on public.quizzes (module_id);
create trigger quizzes_set_updated_at before update on public.quizzes for each row execute function public.set_updated_at();

create table public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null,
  course_id uuid not null,
  position integer not null default 0,
  type public.question_type not null,
  prompt text not null check (char_length(prompt) between 1 and 2000),
  points integer not null default 1 check (points > 0),
  unique (id, course_id),
  foreign key (quiz_id, course_id) references public.quizzes (id, course_id) on delete cascade
);
create index quiz_questions_quiz_idx on public.quiz_questions (quiz_id, course_id);

create table public.quiz_options (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null,
  course_id uuid not null,
  position integer not null default 0,
  text text not null check (char_length(text) between 1 and 500),
  is_correct boolean not null default false,
  foreign key (question_id, course_id) references public.quiz_questions (id, course_id) on delete cascade
);
create index quiz_options_question_idx on public.quiz_options (question_id, course_id);

create table public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid not null references public.quizzes (id) on delete restrict,
  student_id uuid not null references public.profiles (id) on delete restrict,
  attempt_number integer not null,
  status public.attempt_status not null default 'in_progress',
  started_at timestamptz not null default now(),
  deadline_at timestamptz,
  submitted_at timestamptz,
  score integer check (score between 0 and 100),
  passed boolean,
  unique (quiz_id, student_id, attempt_number)
);
create unique index quiz_attempts_one_open_uidx on public.quiz_attempts (quiz_id, student_id) where status = 'in_progress';
create index quiz_attempts_student_idx on public.quiz_attempts (student_id, quiz_id);

create table public.attempt_answers (
  attempt_id uuid not null references public.quiz_attempts (id) on delete cascade,
  question_id uuid not null references public.quiz_questions (id) on delete restrict,
  selected_option_id uuid not null references public.quiz_options (id) on delete restrict,
  is_correct boolean,
  answered_at timestamptz not null default now(),
  primary key (attempt_id, question_id)
);
create index attempt_answers_question_idx on public.attempt_answers (question_id);
create index attempt_answers_option_idx on public.attempt_answers (selected_option_id);

create table public.certificates (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  student_id uuid not null references public.profiles (id) on delete restrict,
  course_id uuid not null references public.courses (id) on delete restrict,
  issued_at timestamptz not null default now(),
  student_name text not null,
  course_title text not null,
  course_hours numeric(6, 1),
  unique (student_id, course_id)
);
create index certificates_course_idx on public.certificates (course_id);

create function public.quiz_course_id(p_quiz_id uuid)
returns uuid language sql stable security definer set search_path = ''
as $$ select course_id from public.quizzes where id = p_quiz_id; $$;

alter table public.quizzes enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.quiz_options enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.attempt_answers enable row level security;
alter table public.certificates enable row level security;

create policy quizzes_select on public.quizzes for select to authenticated
  using ((select public.is_admin()) or public.is_teacher_of(course_id)
    or (status = 'published' and public.is_enrolled(course_id) and public.is_course_published(course_id)));
create policy quizzes_write on public.quizzes for all to authenticated
  using (public.can_manage_course(course_id)) with check (public.can_manage_course(course_id));
create policy quiz_questions_staff on public.quiz_questions for all to authenticated
  using (public.can_manage_course(course_id) or (select public.is_admin()) or public.is_teacher_of(course_id))
  with check (public.can_manage_course(course_id));
create policy quiz_options_staff on public.quiz_options for all to authenticated
  using (public.can_manage_course(course_id) or (select public.is_admin()) or public.is_teacher_of(course_id))
  with check (public.can_manage_course(course_id));
create policy quiz_attempts_select on public.quiz_attempts for select to authenticated
  using (student_id = (select auth.uid()) or (select public.is_admin()) or public.is_teacher_of(public.quiz_course_id(quiz_id)));
create policy attempt_answers_select on public.attempt_answers for select to authenticated
  using (exists (select 1 from public.quiz_attempts a where a.id = attempt_id
    and (a.student_id = (select auth.uid()) or (select public.is_admin()) or public.is_teacher_of(public.quiz_course_id(a.quiz_id)))));
create policy certificates_select on public.certificates for select to authenticated
  using (student_id = (select auth.uid()) or (select public.is_admin()) or public.is_teacher_of(course_id));

revoke all on public.quizzes, public.quiz_questions, public.quiz_options, public.quiz_attempts,
  public.attempt_answers, public.certificates from anon;
revoke insert, update, delete, truncate on public.quiz_attempts, public.attempt_answers, public.certificates from authenticated;
