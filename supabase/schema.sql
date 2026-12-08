-- Zeinth Code: Supabase (PostgreSQL) sxemasi
-- SQL Editor'ga qo'yib bir marta ishga tushiring.

-- Tugatilgan darslar
create table public.progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  lang text not null,
  lesson text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, lang, lesson)
);

alter table public.progress enable row level security;

create policy "progress_select_own" on public.progress
  for select using (auth.uid() = user_id);
create policy "progress_insert_own" on public.progress
  for insert with check (auth.uid() = user_id);
create policy "progress_delete_own" on public.progress
  for delete using (auth.uid() = user_id);

-- Test natijalari
create table public.quiz_results (
  user_id uuid not null references auth.users(id) on delete cascade,
  lang text not null,
  lesson text not null,
  score int not null,
  total int not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, lang, lesson)
);

alter table public.quiz_results enable row level security;

create policy "quiz_select_own" on public.quiz_results
  for select using (auth.uid() = user_id);
create policy "quiz_insert_own" on public.quiz_results
  for insert with check (auth.uid() = user_id);
create policy "quiz_update_own" on public.quiz_results
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Faol kunlar (streak uchun)
create table public.activity_days (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  primary key (user_id, day)
);

alter table public.activity_days enable row level security;

create policy "activity_select_own" on public.activity_days
  for select using (auth.uid() = user_id);
create policy "activity_insert_own" on public.activity_days
  for insert with check (auth.uid() = user_id);