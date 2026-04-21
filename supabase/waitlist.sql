-- Run in Supabase: SQL Editor → New query → Paste → Run.
-- Track B (NEXT_STEPS): id, email, vertical, platforms[], created_at
-- Inserts use the service role from Vercel only (see src/app/api/waitlist).

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  vertical text,
  platforms text[] not null default '{}',
  created_at timestamptz not null default now(),
  constraint waitlist_email_unique unique (email)
);

alter table public.waitlist enable row level security;

-- No anon policies: API route uses service role (bypasses RLS).

create index if not exists waitlist_created_at_idx on public.waitlist (created_at);

-- If you previously created `waitlist` with `role` / `source` columns, run:
-- alter table public.waitlist rename column role to vertical;
-- alter table public.waitlist drop column if exists source;
