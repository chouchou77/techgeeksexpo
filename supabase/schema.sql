-- TechGeeks Speed Challenge — shared leaderboard schema
-- Run this once in Supabase: Dashboard → SQL Editor → New query → paste → Run.
--
-- The public anon key can read and insert attempts. It cannot update or delete
-- rows directly; deleting is only possible through the PIN-protected RPC below.

create table if not exists public.leaderboard (
  id uuid primary key,
  name text not null check (char_length(name) between 1 and 20),
  score integer not null default 0 check (score >= 0),
  correct integer not null default 0 check (correct >= 0),
  incorrect integer not null default 0 check (incorrect >= 0),
  total_attempted integer not null default 0 check (total_attempted >= 0),
  accuracy integer not null default 0 check (accuracy between 0 and 100),
  avg_response_ms integer check (avg_response_ms is null or avg_response_ms >= 0),
  duration_ms integer not null default 60000 check (duration_ms >= 0),
  played_at timestamptz not null default now()
);

create index if not exists leaderboard_ranking_idx
  on public.leaderboard (score desc, correct desc, avg_response_ms asc, played_at asc);

alter table public.leaderboard enable row level security;

grant select, insert on table public.leaderboard to anon, authenticated;

drop policy if exists "Public leaderboard read" on public.leaderboard;
create policy "Public leaderboard read"
  on public.leaderboard
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Public leaderboard insert" on public.leaderboard;
create policy "Public leaderboard insert"
  on public.leaderboard
  for insert
  to anon, authenticated
  with check (true);

-- Hidden organizer reset. Change the PIN here if you change VITE_ADMIN_PIN.
-- Keeping the PIN in the database means a visitor cannot delete scores even if
-- they inspect the frontend bundle.
create or replace function public.reset_shared_leaderboard(p_pin text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_pin is distinct from '2468' then
    raise exception 'Invalid PIN';
  end if;

  delete from public.leaderboard;
end;
$$;

revoke all on function public.reset_shared_leaderboard(text) from public;
grant execute on function public.reset_shared_leaderboard(text) to anon, authenticated;
