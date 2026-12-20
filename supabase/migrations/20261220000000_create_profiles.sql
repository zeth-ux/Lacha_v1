-- One row per anonymous device (auth.uid()). Holds consent flags and optional profile.
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  dialect text not null,
  consent_version text not null,
  consent_training boolean not null,
  consent_public_dataset boolean not null default false,
  consent_commercial boolean not null default false,
  age_confirmed boolean not null,
  nickname text check (char_length(nickname) <= 30),
  district text,
  age_range text,
  gender text,
  consented_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "profiles_select_own" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);
create policy "profiles_insert_own" on public.profiles
  for insert to authenticated with check ((select auth.uid()) = id);
create policy "profiles_update_own" on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create policy "profiles_delete_own" on public.profiles
  for delete to authenticated using ((select auth.uid()) = id);