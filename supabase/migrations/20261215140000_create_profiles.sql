-- Profiles: one row per anonymous device (auth.uid() from Supabase anonymous sign-in).
-- Holds the consent flags (CLAUDE.md rule 4) and the optional profile fields.
-- Clips will reference this row, so a clip can never exist without consent.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  dialect text not null,

  -- Consent. Training consent and the age confirmation are required to record.
  -- Public-dataset release is a separate, optional opt-in (PRD section 8).
  consent_training boolean not null check (consent_training),
  consent_age_confirmed boolean not null check (consent_age_confirmed),
  consent_public_dataset boolean not null default false,
  consent_version text not null,
  consented_at timestamptz not null default now(),

  -- Optional profile, all nullable.
  nickname text check (char_length(nickname) between 1 and 30),
  district text check (char_length(district) <= 60),
  age_range text check (age_range in ('under_18', '18_24', '25_34', '35_44', '45_54', '55_plus')),
  gender text check (gender in ('lelaki', 'perempuan', 'tak_nak_cakap')),

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Each device can only see and change its own row.
create policy "profiles: read own"
  on public.profiles for select
  to authenticated
  using ((select auth.uid()) = id);

create policy "profiles: insert own"
  on public.profiles for insert
  to authenticated
  with check ((select auth.uid()) = id);

create policy "profiles: update own"
  on public.profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- No delete policy yet: "Delete my clips" will be its own feature.

create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();
