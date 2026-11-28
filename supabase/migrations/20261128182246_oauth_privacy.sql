alter type public.signup_source add value if not exists 'oauth_registration';

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_source public.signup_source;
  v_name text;
  v_privacy timestamptz;
  v_provider text := coalesce(new.raw_app_meta_data ->> 'provider', 'email');
begin
  if new.raw_app_meta_data ->> 'signup_source' = 'admin_invite' then
    v_source := 'admin_invite';
  elsif v_provider <> 'email' then
    v_source := 'oauth_registration';
  else
    v_source := 'self_registration';
  end if;

  v_name := btrim(coalesce(
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'name',
    case when v_source = 'oauth_registration' then split_part(coalesce(new.email, ''), '@', 1) end,
    ''
  ));
  v_name := left(v_name, 160);
  if char_length(v_name) = 0 then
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

create or replace function public.accept_privacy_policy()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'authentication required' using errcode = '42501';
  end if;
  perform set_config('app.privileged', 'on', true);
  update public.profiles
    set privacy_accepted_at = now()
    where id = auth.uid() and privacy_accepted_at is null;
end;
$$;

revoke execute on function public.handle_new_auth_user() from public, anon, authenticated;
revoke execute on function public.accept_privacy_policy() from public, anon;
grant execute on function public.accept_privacy_policy() to authenticated;
