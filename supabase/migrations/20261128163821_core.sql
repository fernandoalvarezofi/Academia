create type public.user_role as enum ('admin', 'teacher', 'student');
create type public.signup_source as enum ('self_registration', 'admin_invite');
create type public.publication_status as enum ('draft', 'published');

create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text not null check (char_length(full_name) between 1 and 160),
  role public.user_role not null default 'student',
  is_active boolean not null default true,
  privacy_accepted_at timestamptz,
  signup_source public.signup_source not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_privacy_required
    check (signup_source <> 'self_registration' or privacy_accepted_at is not null)
);

create index profiles_role_idx on public.profiles (role);
create index profiles_is_active_idx on public.profiles (is_active);
create index profiles_email_idx on public.profiles (lower(email));

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

create table public.audit_log (
  id bigint generated always as identity primary key,
  actor_id uuid references public.profiles (id) on delete set null,
  action text not null check (action ~ '^[a-z_]+\.[a-z_]+$'),
  entity_type text not null,
  entity_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index audit_log_created_at_idx on public.audit_log (created_at desc);
create index audit_log_actor_idx on public.audit_log (actor_id);
create index audit_log_entity_idx on public.audit_log (entity_type, entity_id);

create function public.current_user_role()
returns public.user_role
language sql
stable
security definer
set search_path = ''
as $$
  select p.role from public.profiles p where p.id = auth.uid() and p.is_active;
$$;

create function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(public.current_user_role() = 'admin', false);
$$;

create function public.has_aal2()
returns boolean
language sql
stable
set search_path = ''
as $$
  select coalesce(auth.jwt() ->> 'aal' = 'aal2', false);
$$;

create function public.is_admin_aal2()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.is_admin() and public.has_aal2();
$$;

create function public.write_audit(
  p_action text,
  p_entity_type text,
  p_entity_id text,
  p_metadata jsonb default '{}'::jsonb
)
returns void
language sql
security definer
set search_path = ''
as $$
  insert into public.audit_log (actor_id, action, entity_type, entity_id, metadata)
  values (auth.uid(), p_action, p_entity_type, p_entity_id, coalesce(p_metadata, '{}'::jsonb));
$$;

-- Los campos sensibles del perfil solo cambian dentro de funciones que activan app.privileged
-- (alta desde auth, sincronización de correo y funciones de administración auditadas).
create function public.guard_profile_privileged_columns()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if coalesce(current_setting('app.privileged', true), '') <> 'on'
     and (new.id is distinct from old.id
       or new.email is distinct from old.email
       or new.role is distinct from old.role
       or new.is_active is distinct from old.is_active
       or new.signup_source is distinct from old.signup_source
       or new.privacy_accepted_at is distinct from old.privacy_accepted_at
       or new.created_at is distinct from old.created_at) then
    raise exception 'privileged profile columns cannot be modified directly'
      using errcode = '42501';
  end if;
  return new;
end;
$$;

create trigger profiles_guard_privileged_columns
  before update on public.profiles
  for each row execute function public.guard_profile_privileged_columns();

-- El rol nunca se toma de los metadatos del cliente. El origen se distingue por raw_app_meta_data,
-- que solo puede escribirse con la clave secreta.
create function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_source public.signup_source;
  v_name text;
  v_privacy timestamptz;
begin
  v_source := case
    when new.raw_app_meta_data ->> 'signup_source' = 'admin_invite' then 'admin_invite'::public.signup_source
    else 'self_registration'::public.signup_source
  end;

  v_name := btrim(coalesce(new.raw_user_meta_data ->> 'full_name', ''));
  if char_length(v_name) not between 1 and 160 then
    raise exception 'full_name is required' using errcode = '22023';
  end if;

  if v_source = 'self_registration' then
    if coalesce(new.raw_user_meta_data ->> 'privacy_accepted', '') <> 'true' then
      raise exception 'privacy policy acceptance is required' using errcode = '22023';
    end if;
    v_privacy := now();
  end if;

  insert into public.profiles (id, email, full_name, role, signup_source, privacy_accepted_at)
  values (new.id, coalesce(new.email, ''), v_name, 'student', v_source, v_privacy);

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_auth_user();

create function public.sync_profile_email()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform set_config('app.privileged', 'on', true);
  update public.profiles set email = coalesce(new.email, '') where id = new.id;
  return new;
end;
$$;

create trigger on_auth_user_email_changed
  after update of email on auth.users
  for each row
  when (old.email is distinct from new.email)
  execute function public.sync_profile_email();

create function public.admin_set_user_role(p_user_id uuid, p_role public.user_role)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_previous public.user_role;
begin
  if not public.is_admin_aal2() then
    raise exception 'admin with two-factor authentication required' using errcode = '42501';
  end if;
  if p_user_id = auth.uid() then
    raise exception 'admins cannot change their own role' using errcode = '42501';
  end if;

  select role into v_previous from public.profiles where id = p_user_id for update;
  if not found then
    raise exception 'profile not found' using errcode = 'P0002';
  end if;
  if v_previous = p_role then
    return;
  end if;

  perform set_config('app.privileged', 'on', true);
  update public.profiles set role = p_role where id = p_user_id;
  perform public.write_audit('user.role_changed', 'profile', p_user_id::text,
    jsonb_build_object('from', v_previous, 'to', p_role));
end;
$$;

create function public.admin_set_user_active(p_user_id uuid, p_active boolean)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_previous boolean;
begin
  if not public.is_admin_aal2() then
    raise exception 'admin with two-factor authentication required' using errcode = '42501';
  end if;
  if p_user_id = auth.uid() then
    raise exception 'admins cannot change their own status' using errcode = '42501';
  end if;

  select is_active into v_previous from public.profiles where id = p_user_id for update;
  if not found then
    raise exception 'profile not found' using errcode = 'P0002';
  end if;
  if v_previous = p_active then
    return;
  end if;

  perform set_config('app.privileged', 'on', true);
  update public.profiles set is_active = p_active where id = p_user_id;
  perform public.write_audit(
    case when p_active then 'user.activated' else 'user.deactivated' end,
    'profile', p_user_id::text, '{}'::jsonb);
end;
$$;

alter table public.profiles enable row level security;
alter table public.audit_log enable row level security;

create policy profiles_select_own_or_admin on public.profiles
  for select to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()));

create policy profiles_update_own on public.profiles
  for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

create policy profiles_update_admin on public.profiles
  for update to authenticated
  using ((select public.is_admin_aal2()))
  with check ((select public.is_admin_aal2()));

create policy audit_log_select_admin on public.audit_log
  for select to authenticated
  using ((select public.is_admin_aal2()));

revoke all on public.profiles from anon;
revoke insert, delete, truncate on public.profiles from authenticated;
revoke all on public.audit_log from anon;
revoke insert, update, delete, truncate on public.audit_log from authenticated;

revoke execute on function public.write_audit(text, text, text, jsonb) from public, anon, authenticated;
revoke execute on function public.handle_new_auth_user() from public, anon, authenticated;
revoke execute on function public.sync_profile_email() from public, anon, authenticated;
revoke execute on function public.guard_profile_privileged_columns() from public, anon, authenticated;
revoke execute on function public.admin_set_user_role(uuid, public.user_role) from public, anon;
revoke execute on function public.admin_set_user_active(uuid, boolean) from public, anon;
grant execute on function public.admin_set_user_role(uuid, public.user_role) to authenticated;
grant execute on function public.admin_set_user_active(uuid, boolean) to authenticated;
