-- Shared question counter for the website chat assistant.
-- Run once in Supabase: SQL Editor, New query, paste, Run.
-- Safe to run twice. Only the server (secret key) can use it; visitors cannot.

create table if not exists public.chat_hits (
  bucket text primary key,
  count integer not null default 0,
  expires_at timestamptz not null
);

alter table public.chat_hits enable row level security;
-- No policies: the website's secret key bypasses row-level security, visitors get nothing.

create or replace function public.chat_hit(p_bucket text, p_ttl_seconds integer)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  n integer;
begin
  insert into public.chat_hits (bucket, count, expires_at)
  values (p_bucket, 1, now() + make_interval(secs => p_ttl_seconds))
  on conflict (bucket) do update set count = public.chat_hits.count + 1
  returning count into n;

  -- Tidy old rows now and then so the table stays tiny.
  if random() < 0.02 then
    delete from public.chat_hits where expires_at < now();
  end if;

  return n;
end;
$$;

revoke all on function public.chat_hit(text, integer) from public, anon, authenticated;
grant execute on function public.chat_hit(text, integer) to service_role;
