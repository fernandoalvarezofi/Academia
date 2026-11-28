create type public.lesson_type as enum ('video', 'resource', 'live_session');
create type public.material_kind as enum ('file', 'link');
create type public.program_type as enum ('diploma', 'specialization', 'course', 'seminar');

create table public.subject_areas (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null unique check (char_length(name) between 1 and 120),
  description text check (char_length(description) <= 2000),
  cover_path text,
  cover_alt text check (char_length(cover_alt) <= 300),
  position_order integer not null default 0,
  is_public boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index subject_areas_public_order_idx on public.subject_areas (is_public, position_order);
create trigger subject_areas_set_updated_at before update on public.subject_areas
  for each row execute function public.set_updated_at();

create table public.teacher_profiles (
  profile_id uuid primary key references public.profiles (id) on delete cascade,
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  display_name text not null check (char_length(display_name) between 1 and 160),
  headline text check (char_length(headline) <= 200),
  bio text check (char_length(bio) <= 5000),
  photo_path text,
  is_public boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger teacher_profiles_set_updated_at before update on public.teacher_profiles
  for each row execute function public.set_updated_at();

create table public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (char_length(title) between 1 and 200),
  summary text check (char_length(summary) <= 500),
  description text check (char_length(description) <= 20000),
  cover_path text,
  level text check (char_length(level) <= 60),
  hours numeric(6, 1) check (hours is null or hours > 0),
  status public.publication_status not null default 'draft',
  published_at timestamptz,
  search_vector tsvector generated always as (
    to_tsvector('spanish', coalesce(title, '') || ' ' || coalesce(summary, ''))
  ) stored,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint courses_published_at_required check (status <> 'published' or published_at is not null)
);
create index courses_status_idx on public.courses (status);
create index courses_level_idx on public.courses (level);
create index courses_created_by_idx on public.courses (created_by);
create index courses_search_idx on public.courses using gin (search_vector);
create trigger courses_set_updated_at before update on public.courses
  for each row execute function public.set_updated_at();

create table public.course_teachers (
  course_id uuid not null references public.courses (id) on delete cascade,
  teacher_id uuid not null references public.profiles (id) on delete restrict,
  created_at timestamptz not null default now(),
  primary key (course_id, teacher_id)
);
create index course_teachers_teacher_idx on public.course_teachers (teacher_id);

create table public.course_modules (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 200),
  position integer not null check (position >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, course_id),
  constraint course_modules_position_unique unique (course_id, position) deferrable initially deferred
);
create trigger course_modules_set_updated_at before update on public.course_modules
  for each row execute function public.set_updated_at();

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null,
  course_id uuid not null,
  title text not null check (char_length(title) between 1 and 200),
  description text check (char_length(description) <= 10000),
  type public.lesson_type not null,
  position integer not null check (position >= 0),
  status public.publication_status not null default 'draft',
  bunny_video_id text check (char_length(bunny_video_id) <= 100),
  video_duration_seconds integer check (video_duration_seconds is null or video_duration_seconds >= 0),
  external_url text check (external_url is null or external_url ~ '^https://'),
  scheduled_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (id, course_id),
  foreign key (module_id, course_id) references public.course_modules (id, course_id) on delete cascade,
  constraint lessons_position_unique unique (module_id, position) deferrable initially deferred,
  constraint lessons_type_fields check (
    (type = 'video' and external_url is null)
    or (type = 'live_session' and bunny_video_id is null)
    or (type = 'resource' and bunny_video_id is null and external_url is null)
  )
);
create index lessons_module_idx on public.lessons (module_id);
create index lessons_course_status_idx on public.lessons (course_id, status);
create trigger lessons_set_updated_at before update on public.lessons
  for each row execute function public.set_updated_at();

create table public.lesson_materials (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null,
  course_id uuid not null,
  kind public.material_kind not null,
  title text not null check (char_length(title) between 1 and 200),
  position integer not null default 0 check (position >= 0),
  storage_path text,
  mime_type text check (char_length(mime_type) <= 120),
  size_bytes bigint check (size_bytes is null or size_bytes >= 0),
  url text check (url is null or url ~ '^https://'),
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (lesson_id, course_id) references public.lessons (id, course_id) on delete cascade,
  constraint lesson_materials_kind_fields check (
    (kind = 'file' and storage_path is not null and url is null)
    or (kind = 'link' and url is not null and storage_path is null)
  )
);
create index lesson_materials_lesson_idx on public.lesson_materials (lesson_id);
create index lesson_materials_course_idx on public.lesson_materials (course_id);
create index lesson_materials_created_by_idx on public.lesson_materials (created_by);
create trigger lesson_materials_set_updated_at before update on public.lesson_materials
  for each row execute function public.set_updated_at();

create table public.course_subject_areas (
  course_id uuid not null references public.courses (id) on delete cascade,
  subject_area_id uuid not null references public.subject_areas (id) on delete restrict,
  primary key (course_id, subject_area_id)
);
create index course_subject_areas_area_idx on public.course_subject_areas (subject_area_id);

create table public.programs (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  type public.program_type not null,
  title text not null check (char_length(title) between 1 and 200),
  summary text check (char_length(summary) <= 500),
  description text check (char_length(description) <= 20000),
  cover_path text,
  hours numeric(6, 1) check (hours is null or hours > 0),
  status public.publication_status not null default 'draft',
  published_at timestamptz,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint programs_published_at_required check (status <> 'published' or published_at is not null)
);
create index programs_status_type_idx on public.programs (status, type);
create index programs_created_by_idx on public.programs (created_by);
create trigger programs_set_updated_at before update on public.programs
  for each row execute function public.set_updated_at();

create table public.program_courses (
  program_id uuid not null references public.programs (id) on delete cascade,
  course_id uuid not null references public.courses (id) on delete restrict,
  position integer not null default 0 check (position >= 0),
  primary key (program_id, course_id),
  constraint program_courses_position_unique unique (program_id, position) deferrable initially deferred
);
create index program_courses_course_idx on public.program_courses (course_id);

create table public.program_subject_areas (
  program_id uuid not null references public.programs (id) on delete cascade,
  subject_area_id uuid not null references public.subject_areas (id) on delete restrict,
  primary key (program_id, subject_area_id)
);
create index program_subject_areas_area_idx on public.program_subject_areas (subject_area_id);

create function public.is_teacher_of(p_course_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.course_teachers ct
    join public.profiles p on p.id = ct.teacher_id
    where ct.course_id = p_course_id
      and ct.teacher_id = auth.uid()
      and p.is_active
      and p.role = 'teacher'
  );
$$;

create function public.is_course_published(p_course_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.courses c where c.id = p_course_id and c.status = 'published');
$$;

create function public.is_program_published(p_program_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.programs p where p.id = p_program_id and p.status = 'published');
$$;

create function public.can_manage_course(p_course_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.is_admin_aal2() or (public.is_teacher_of(p_course_id) and public.has_aal2());
$$;

create function public.set_published_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.status = 'published' and new.published_at is null then
    new.published_at := now();
  end if;
  return new;
end;
$$;

create trigger courses_set_published_at before insert or update of status on public.courses
  for each row execute function public.set_published_at();
create trigger programs_set_published_at before insert or update of status on public.programs
  for each row execute function public.set_published_at();

create function public.guard_teacher_profile_columns()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if not public.is_admin_aal2()
     and (new.profile_id is distinct from old.profile_id
       or new.slug is distinct from old.slug
       or new.is_public is distinct from old.is_public) then
    raise exception 'only admins can change slug or visibility' using errcode = '42501';
  end if;
  return new;
end;
$$;

create trigger teacher_profiles_guard_columns before update on public.teacher_profiles
  for each row execute function public.guard_teacher_profile_columns();

alter table public.subject_areas enable row level security;
alter table public.teacher_profiles enable row level security;
alter table public.courses enable row level security;
alter table public.course_teachers enable row level security;
alter table public.course_modules enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_materials enable row level security;
alter table public.course_subject_areas enable row level security;
alter table public.programs enable row level security;
alter table public.program_courses enable row level security;
alter table public.program_subject_areas enable row level security;

create policy subject_areas_select on public.subject_areas
  for select to anon, authenticated
  using (is_public or (select public.is_admin()));
create policy subject_areas_write_admin on public.subject_areas
  for all to authenticated
  using ((select public.is_admin_aal2()))
  with check ((select public.is_admin_aal2()));

create policy teacher_profiles_select on public.teacher_profiles
  for select to anon, authenticated
  using (is_public or profile_id = (select auth.uid()) or (select public.is_admin()));
create policy teacher_profiles_insert_admin on public.teacher_profiles
  for insert to authenticated
  with check ((select public.is_admin_aal2()));
create policy teacher_profiles_update on public.teacher_profiles
  for update to authenticated
  using (profile_id = (select auth.uid()) or (select public.is_admin_aal2()))
  with check (profile_id = (select auth.uid()) or (select public.is_admin_aal2()));
create policy teacher_profiles_delete_admin on public.teacher_profiles
  for delete to authenticated
  using ((select public.is_admin_aal2()));

create policy courses_select on public.courses
  for select to anon, authenticated
  using (status = 'published' or (select public.is_admin()) or public.is_teacher_of(id));
create policy courses_insert_admin on public.courses
  for insert to authenticated
  with check ((select public.is_admin_aal2()));
create policy courses_update on public.courses
  for update to authenticated
  using (public.can_manage_course(id))
  with check (public.can_manage_course(id));
create policy courses_delete_admin on public.courses
  for delete to authenticated
  using ((select public.is_admin_aal2()));

create policy course_teachers_select on public.course_teachers
  for select to anon, authenticated
  using (
    public.is_course_published(course_id)
    or teacher_id = (select auth.uid())
    or (select public.is_admin())
  );
create policy course_teachers_write_admin on public.course_teachers
  for all to authenticated
  using ((select public.is_admin_aal2()))
  with check ((select public.is_admin_aal2()));

create policy course_subject_areas_select on public.course_subject_areas
  for select to anon, authenticated
  using (
    (select public.is_admin())
    or (
      public.is_course_published(course_id)
      and exists (select 1 from public.subject_areas a where a.id = subject_area_id and a.is_public)
    )
  );
create policy course_subject_areas_write_admin on public.course_subject_areas
  for all to authenticated
  using ((select public.is_admin_aal2()))
  with check ((select public.is_admin_aal2()));

create policy programs_select on public.programs
  for select to anon, authenticated
  using (status = 'published' or (select public.is_admin()));
create policy programs_write_admin on public.programs
  for all to authenticated
  using ((select public.is_admin_aal2()))
  with check ((select public.is_admin_aal2()));

create policy program_courses_select on public.program_courses
  for select to anon, authenticated
  using (public.is_program_published(program_id) or (select public.is_admin()));
create policy program_courses_write_admin on public.program_courses
  for all to authenticated
  using ((select public.is_admin_aal2()))
  with check ((select public.is_admin_aal2()));

create policy program_subject_areas_select on public.program_subject_areas
  for select to anon, authenticated
  using (
    (select public.is_admin())
    or (
      public.is_program_published(program_id)
      and exists (select 1 from public.subject_areas a where a.id = subject_area_id and a.is_public)
    )
  );
create policy program_subject_areas_write_admin on public.program_subject_areas
  for all to authenticated
  using ((select public.is_admin_aal2()))
  with check ((select public.is_admin_aal2()));

revoke insert, update, delete, truncate on
  public.subject_areas, public.teacher_profiles, public.courses, public.course_teachers,
  public.course_modules, public.lessons, public.lesson_materials, public.course_subject_areas,
  public.programs, public.program_courses, public.program_subject_areas
from anon;
revoke all on public.course_modules, public.lessons, public.lesson_materials from anon;

revoke execute on function public.guard_teacher_profile_columns() from public, anon, authenticated;
revoke execute on function public.set_published_at() from public, anon, authenticated;
