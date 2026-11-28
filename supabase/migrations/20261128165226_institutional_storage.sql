create type public.affiliation_kind as enum ('agreement', 'certification');
create type public.post_kind as enum ('news', 'research');

create table public.authorities (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 1 and 160),
  position text not null check (char_length(position) between 1 and 160),
  bio text check (char_length(bio) <= 5000),
  photo_path text,
  photo_alt text check (char_length(photo_alt) <= 300),
  position_order integer not null default 0,
  is_public boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index authorities_public_order_idx on public.authorities (is_public, position_order);
create trigger authorities_set_updated_at before update on public.authorities
  for each row execute function public.set_updated_at();

create table public.affiliations (
  id uuid primary key default gen_random_uuid(),
  kind public.affiliation_kind not null,
  organization_name text not null check (char_length(organization_name) between 1 and 200),
  title text not null check (char_length(title) between 1 and 200),
  description text check (char_length(description) <= 5000),
  logo_path text,
  logo_alt text check (char_length(logo_alt) <= 300),
  url text check (url is null or url ~ '^https://'),
  valid_from date,
  valid_until date,
  position_order integer not null default 0,
  is_public boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint affiliations_valid_range check (valid_until is null or valid_from is null or valid_until >= valid_from)
);
create index affiliations_kind_public_order_idx on public.affiliations (kind, is_public, position_order);
create trigger affiliations_set_updated_at before update on public.affiliations
  for each row execute function public.set_updated_at();

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  kind public.post_kind not null,
  slug text not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (char_length(title) between 1 and 200),
  summary text not null check (char_length(summary) between 1 and 500),
  body text not null default '' check (char_length(body) <= 50000),
  author_name text not null check (char_length(author_name) between 1 and 200),
  cover_path text,
  cover_alt text check (char_length(cover_alt) <= 300),
  status public.publication_status not null default 'draft',
  published_at timestamptz,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (kind, slug),
  constraint posts_published_at_required check (status <> 'published' or published_at is not null),
  constraint posts_cover_alt_required check (cover_path is null or cover_alt is not null)
);
create index posts_listing_idx on public.posts (kind, status, published_at desc);
create index posts_created_by_idx on public.posts (created_by);
create trigger posts_set_updated_at before update on public.posts
  for each row execute function public.set_updated_at();
create trigger posts_set_published_at before insert or update of status on public.posts
  for each row execute function public.set_published_at();

alter table public.authorities enable row level security;
alter table public.affiliations enable row level security;
alter table public.posts enable row level security;

create policy authorities_select on public.authorities
  for select to anon, authenticated using (is_public or (select public.is_admin()));
create policy authorities_write_admin on public.authorities
  for all to authenticated
  using ((select public.is_admin_aal2())) with check ((select public.is_admin_aal2()));

create policy affiliations_select on public.affiliations
  for select to anon, authenticated using (is_public or (select public.is_admin()));
create policy affiliations_write_admin on public.affiliations
  for all to authenticated
  using ((select public.is_admin_aal2())) with check ((select public.is_admin_aal2()));

create policy posts_select on public.posts
  for select to anon, authenticated using (status = 'published' or (select public.is_admin()));
create policy posts_write_admin on public.posts
  for all to authenticated
  using ((select public.is_admin_aal2())) with check ((select public.is_admin_aal2()));

revoke insert, update, delete, truncate on public.authorities, public.affiliations, public.posts from anon;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('course-materials', 'course-materials', false, 104857600, array[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'image/png', 'image/jpeg', 'image/webp',
    'audio/mpeg', 'audio/mp4', 'audio/ogg',
    'text/plain', 'application/zip'
  ]),
  ('public-assets', 'public-assets', true, 5242880, array['image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do nothing;

-- Rutas de materiales: courses/{course_id}/{lesson_id}/{archivo}. Una ruta mal formada no habilita acceso.
create function public.storage_course_id(p_name text)
returns uuid
language sql
immutable
set search_path = ''
as $$
  select case
    when (string_to_array(p_name, '/'))[1] = 'courses'
     and (string_to_array(p_name, '/'))[2] ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    then ((string_to_array(p_name, '/'))[2])::uuid
  end;
$$;

create policy course_materials_select on storage.objects
  for select to authenticated
  using (
    bucket_id = 'course-materials'
    and public.storage_course_id(name) is not null
    and public.can_view_course_content(public.storage_course_id(name))
  );
create policy course_materials_insert on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'course-materials'
    and public.storage_course_id(name) is not null
    and public.can_manage_course(public.storage_course_id(name))
  );
create policy course_materials_update on storage.objects
  for update to authenticated
  using (
    bucket_id = 'course-materials'
    and public.storage_course_id(name) is not null
    and public.can_manage_course(public.storage_course_id(name))
  )
  with check (
    bucket_id = 'course-materials'
    and public.storage_course_id(name) is not null
    and public.can_manage_course(public.storage_course_id(name))
  );
create policy course_materials_delete on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'course-materials'
    and public.storage_course_id(name) is not null
    and public.can_manage_course(public.storage_course_id(name))
  );

create policy public_assets_write_admin on storage.objects
  for all to authenticated
  using (bucket_id = 'public-assets' and (select public.is_admin_aal2()))
  with check (bucket_id = 'public-assets' and (select public.is_admin_aal2()));
