create table public.newsletter_subscriptions (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  privacy_version date not null,
  created_at timestamptz not null default now(),
  constraint newsletter_subscriptions_email_key unique (email),
  constraint newsletter_subscriptions_email_format check (
    email = lower(email)
    and char_length(email) between 6 and 254
    and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  )
);

create index newsletter_subscriptions_created_at_idx
  on public.newsletter_subscriptions (created_at desc);

create function public.subscribe_newsletter(p_email text, p_privacy_version date)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_email text := lower(btrim(p_email));
  v_recent integer;
begin
  if v_email is null
    or char_length(v_email) not between 6 and 254
    or v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'invalid email' using errcode = '22023';
  end if;
  if p_privacy_version is null or p_privacy_version > current_date then
    raise exception 'invalid privacy version' using errcode = '22023';
  end if;

  select count(*) into v_recent
  from public.newsletter_subscriptions
  where created_at > now() - interval '1 minute';
  if v_recent >= 30 then
    raise exception 'too many subscriptions' using errcode = '54000';
  end if;

  insert into public.newsletter_subscriptions (email, privacy_version)
  values (v_email, p_privacy_version)
  on conflict (email) do nothing;
end;
$$;

create function public.admin_delete_newsletter_subscription(p_subscription_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform private.assert_admin_aal2();

  delete from public.newsletter_subscriptions where id = p_subscription_id;
  if not found then
    raise exception 'subscription not found' using errcode = 'P0002';
  end if;

  perform public.write_audit('newsletter.subscription_deleted', 'newsletter_subscription', p_subscription_id::text, '{}'::jsonb);
end;
$$;

alter table public.newsletter_subscriptions enable row level security;

create policy newsletter_subscriptions_select_admin on public.newsletter_subscriptions
  for select to authenticated
  using (private.is_admin_aal2());

revoke all on public.newsletter_subscriptions from anon;
revoke insert, update, delete, truncate on public.newsletter_subscriptions from authenticated;

revoke execute on function public.subscribe_newsletter(text, date) from public;
revoke execute on function public.admin_delete_newsletter_subscription(uuid) from public, anon;
grant execute on function public.subscribe_newsletter(text, date) to anon, authenticated;
grant execute on function public.admin_delete_newsletter_subscription(uuid) to authenticated;
