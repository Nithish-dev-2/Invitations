-- Vijay & Vasumathi — Seventh RSVP system
-- Run this in Supabase Dashboard > SQL Editor.
-- Table names are quoted so their requested capitalization is preserved.
--
-- IMPORTANT: this is an independent RSVP system. It does not rename, alter,
-- delete, or reuse the existing public.rsvps and public.rsvp_admins tables.
-- All tables, indexes, policies, and functions below use the Seventh RSVP names.

create extension if not exists pgcrypto;

create table if not exists public."Seventh_RSVP" (
  id uuid primary key default gen_random_uuid(),
  guest_name text not null check (char_length(trim(guest_name)) between 1 and 120),
  attendee_count smallint not null default 1 check (attendee_count between 0 and 20),
  attending boolean not null default true,
  selected_events text[] not null default '{}',
  wish text check (wish is null or char_length(wish) <= 600),
  has_wish boolean generated always as (char_length(trim(coalesce(wish, ''))) > 0) stored,
  created_at timestamptz not null default now(),
  constraint seventh_rsvp_attendee_count check (
    (attending = true and attendee_count between 1 and 20)
    or (attending = false and attendee_count = 0)
  )
);

create index if not exists seventh_rsvp_created_at_idx
  on public."Seventh_RSVP" (created_at desc);
create index if not exists seventh_rsvp_attending_idx
  on public."Seventh_RSVP" (attending, created_at desc);
create index if not exists seventh_rsvp_has_wish_idx
  on public."Seventh_RSVP" (has_wish, created_at desc);

-- Passwords are managed securely by Supabase Auth, never stored in this table.
-- This table is the allow-list for authenticated dashboard users.
create table if not exists public."Seventh_RSVP_Admin" (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text unique,
  created_at timestamptz not null default now()
);

alter table public."Seventh_RSVP" enable row level security;
alter table public."Seventh_RSVP_Admin" enable row level security;

grant usage on schema public to anon, authenticated;
grant insert on table public."Seventh_RSVP" to anon, authenticated;
grant select on table public."Seventh_RSVP" to authenticated;
grant select on table public."Seventh_RSVP_Admin" to authenticated;

create or replace function public.is_seventh_rsvp_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public."Seventh_RSVP_Admin"
    where user_id = auth.uid()
  );
$$;

revoke all on function public.is_seventh_rsvp_admin() from public;
grant execute on function public.is_seventh_rsvp_admin() to authenticated;

drop policy if exists "Anyone can submit Seventh RSVP" on public."Seventh_RSVP";
create policy "Anyone can submit Seventh RSVP"
  on public."Seventh_RSVP"
  for insert
  to anon, authenticated
  with check (
    char_length(trim(guest_name)) between 1 and 120
    and (
      (attending = true and attendee_count between 1 and 20 and cardinality(selected_events) > 0)
      or (attending = false and attendee_count = 0 and cardinality(selected_events) = 0)
    )
    and (wish is null or char_length(wish) <= 600)
  );

drop policy if exists "Seventh RSVP admins can read responses" on public."Seventh_RSVP";
create policy "Seventh RSVP admins can read responses"
  on public."Seventh_RSVP"
  for select
  to authenticated
  using (public.is_seventh_rsvp_admin());

drop policy if exists "Admins can read own allow-list row" on public."Seventh_RSVP_Admin";
create policy "Admins can read own allow-list row"
  on public."Seventh_RSVP_Admin"
  for select
  to authenticated
  using (user_id = auth.uid());

-- Public submission endpoint. It accepts only the fields used by the website,
-- validates them again in PostgreSQL, and does not expose table read access.
create or replace function public.submit_seventh_rsvp(
  p_guest_name text,
  p_attending boolean,
  p_selected_events text[],
  p_attendee_count integer,
  p_wish text default null
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  new_id uuid;
  allowed_events constant text[] := array[
    'sangeet',
    'haldi-mehendi',
    'pellikoduku-pellikuthuru',
    'wedding',
    'vratham-reception'
  ];
begin
  if char_length(trim(coalesce(p_guest_name, ''))) not between 1 and 120 then
    raise exception 'Please enter a valid guest name.' using errcode = '22023';
  end if;
  if p_wish is not null and char_length(p_wish) > 600 then
    raise exception 'The wish is too long.' using errcode = '22023';
  end if;
  if p_attending and (p_attendee_count not between 1 and 20 or cardinality(p_selected_events) = 0) then
    raise exception 'Please select an event and a valid guest count.' using errcode = '22023';
  end if;
  if not p_attending and (p_attendee_count <> 0 or cardinality(p_selected_events) <> 0) then
    raise exception 'Declined responses cannot include guests or events.' using errcode = '22023';
  end if;
  if exists (select 1 from unnest(p_selected_events) event_id where not event_id = any(allowed_events)) then
    raise exception 'An unknown celebration was selected.' using errcode = '22023';
  end if;

  insert into public."Seventh_RSVP" (guest_name, attending, selected_events, attendee_count, wish)
  values (trim(p_guest_name), p_attending, p_selected_events, p_attendee_count, nullif(trim(coalesce(p_wish, '')), ''))
  returning id into new_id;
  return new_id;
end;
$$;

revoke all on function public.submit_seventh_rsvp(text, boolean, text[], integer, text) from public;
grant execute on function public.submit_seventh_rsvp(text, boolean, text[], integer, text) to anon, authenticated;

-- Private aggregate used by the admin dashboard statistics.
create or replace function public.seventh_rsvp_stats()
returns table (
  total_responses bigint,
  attending_responses bigint,
  not_attending_responses bigint,
  total_attendees bigint,
  wishes_count bigint
)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not public.is_seventh_rsvp_admin() then
    raise exception 'Not authorised' using errcode = '42501';
  end if;

  return query
  select
    count(*)::bigint,
    count(*) filter (where attending)::bigint,
    count(*) filter (where not attending)::bigint,
    coalesce(sum(attendee_count) filter (where attending), 0)::bigint,
    count(*) filter (where has_wish)::bigint
  from public."Seventh_RSVP";
end;
$$;

revoke all on function public.seventh_rsvp_stats() from public;
grant execute on function public.seventh_rsvp_stats() to authenticated;

-- ADMIN SETUP
-- 1. Supabase Dashboard > Authentication > Users > Add user.
-- 2. Set the admin email and password there.
-- 3. Copy that user's UUID and run:
--
-- insert into public."Seventh_RSVP_Admin" (user_id, email)
-- values ('YOUR_ADMIN_AUTH_USER_UUID', 'admin@example.com')
-- on conflict (user_id) do update set email = excluded.email;

-- Useful manual query:
-- select guest_name, attendee_count, attending, selected_events, wish, created_at
-- from public."Seventh_RSVP"
-- order by created_at desc;
