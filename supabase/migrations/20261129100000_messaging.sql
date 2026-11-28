create table public.message_threads (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses (id) on delete restrict,
  student_id uuid not null references public.profiles (id) on delete restrict,
  created_at timestamptz not null default now(),
  last_message_at timestamptz not null default now(),
  unique (course_id, student_id)
);
create index message_threads_student_idx on public.message_threads (student_id, last_message_at desc);
create index message_threads_course_idx on public.message_threads (course_id, last_message_at desc);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references public.message_threads (id) on delete cascade,
  author_id uuid not null references public.profiles (id) on delete restrict,
  body text not null check (char_length(body) between 1 and 5000),
  created_at timestamptz not null default now()
);
create index messages_thread_idx on public.messages (thread_id, created_at);
create index messages_author_idx on public.messages (author_id, created_at desc);

create table public.thread_reads (
  thread_id uuid not null references public.message_threads (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  last_read_at timestamptz not null default now(),
  primary key (thread_id, user_id)
);
create index thread_reads_user_idx on public.thread_reads (user_id);

create function public.can_access_thread(p_thread_id uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.message_threads t
    where t.id = p_thread_id
      and (t.student_id = auth.uid() or public.is_teacher_of(t.course_id) or public.is_admin())
  );
$$;

create function public.can_post_in_thread(p_thread_id uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.message_threads t
    where t.id = p_thread_id
      and (
        (t.student_id = auth.uid() and public.is_enrolled(t.course_id))
        or (public.is_teacher_of(t.course_id) and public.has_aal2())
        or public.is_admin_aal2()
      )
  );
$$;

alter table public.message_threads enable row level security;
alter table public.messages enable row level security;
alter table public.thread_reads enable row level security;

create policy message_threads_select on public.message_threads for select to authenticated
  using (student_id = (select auth.uid()) or public.is_teacher_of(course_id) or (select public.is_admin()));
create policy messages_select on public.messages for select to authenticated
  using (public.can_access_thread(thread_id));
create policy thread_reads_select on public.thread_reads for select to authenticated
  using (user_id = (select auth.uid()));

revoke all on public.message_threads, public.messages, public.thread_reads from anon;
revoke insert, update, delete, truncate on public.message_threads, public.messages, public.thread_reads from authenticated;

create function public.start_course_thread(p_course_id uuid)
returns uuid language plpgsql security definer set search_path = ''
as $$
declare
  v_id uuid;
begin
  if not public.is_enrolled(p_course_id) or not public.is_course_published(p_course_id) then
    raise exception 'course not accessible' using errcode = '42501';
  end if;
  insert into public.message_threads (course_id, student_id) values (p_course_id, auth.uid())
  on conflict (course_id, student_id) do nothing;
  select id into v_id from public.message_threads where course_id = p_course_id and student_id = auth.uid();
  return v_id;
end;
$$;

create function public.post_message(p_thread_id uuid, p_body text)
returns uuid language plpgsql security definer set search_path = ''
as $$
declare
  v_body text := btrim(p_body);
  v_id uuid;
begin
  if not public.can_post_in_thread(p_thread_id) then
    raise exception 'thread not accessible' using errcode = '42501';
  end if;
  if char_length(v_body) not between 1 and 5000 then
    raise exception 'invalid message' using errcode = '22023';
  end if;
  if (select count(*) from public.messages where author_id = auth.uid() and created_at > now() - interval '1 hour') >= 30 then
    raise exception 'rate limited' using errcode = 'P0001';
  end if;

  insert into public.messages (thread_id, author_id, body) values (p_thread_id, auth.uid(), v_body) returning id into v_id;
  update public.message_threads set last_message_at = now() where id = p_thread_id;
  insert into public.thread_reads (thread_id, user_id, last_read_at) values (p_thread_id, auth.uid(), now())
  on conflict (thread_id, user_id) do update set last_read_at = excluded.last_read_at;
  return v_id;
end;
$$;

create function public.mark_thread_read(p_thread_id uuid)
returns void language plpgsql security definer set search_path = ''
as $$
begin
  if not public.can_access_thread(p_thread_id) then
    raise exception 'thread not accessible' using errcode = '42501';
  end if;
  insert into public.thread_reads (thread_id, user_id, last_read_at) values (p_thread_id, auth.uid(), now())
  on conflict (thread_id, user_id) do update set last_read_at = excluded.last_read_at;
end;
$$;

create function public.unread_thread_ids()
returns setof uuid language sql stable security definer set search_path = ''
as $$
  select t.id
  from public.message_threads t
  left join public.thread_reads r on r.thread_id = t.id and r.user_id = auth.uid()
  where (t.student_id = auth.uid() or public.is_teacher_of(t.course_id))
    and exists (
      select 1 from public.messages m
      where m.thread_id = t.id and m.author_id <> auth.uid()
        and m.created_at > coalesce(r.last_read_at, '-infinity'::timestamptz)
    );
$$;

revoke execute on function public.can_access_thread(uuid) from public, anon;
revoke execute on function public.can_post_in_thread(uuid) from public, anon;
revoke execute on function public.start_course_thread(uuid) from public, anon;
revoke execute on function public.post_message(uuid, text) from public, anon;
revoke execute on function public.mark_thread_read(uuid) from public, anon;
revoke execute on function public.unread_thread_ids() from public, anon;
grant execute on function public.can_access_thread(uuid) to authenticated;
grant execute on function public.can_post_in_thread(uuid) to authenticated;
grant execute on function public.start_course_thread(uuid) to authenticated;
grant execute on function public.post_message(uuid, text) to authenticated;
grant execute on function public.mark_thread_read(uuid) to authenticated;
grant execute on function public.unread_thread_ids() to authenticated;
